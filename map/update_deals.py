"""국토교통부 아파트 전월세 실거래가 API에서 동작구 최근 거래를 받아 data/deals.json 을 만든다.

인증키: 환경변수 DATA_GO_KR_KEY 또는 data_go_kr_key (인코딩·디코딩 키 모두 가능). 화면이나 오류에 키를 출력하지 않는다.
  python3 update_deals.py           deals.json 갱신
  python3 update_deals.py --rows    받은 거래 중 전용 60.05㎡ 이하를 data/rows.json 에 저장 (단지 맞추기용)

data/match.json: {"시트 단지명": {"dong": "상도동", "names": ["API 단지명", ...], "jibun": "번지(선택)"}}
받기에 실패하면 기존 deals.json 을 그대로 두고 오류로 끝난다.
"""
import json, os, sys, time, urllib.error, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

URL = "https://apis.data.go.kr/1613000/RTMSDataSvcAptRent/getRTMSDataSvcAptRent"
DATA = Path(__file__).parent / "data"
SIGUNGU = "11590"   # 동작구
MONTHS = 13
MAX_AREA = 60.05    # 시트가 60.00, 60.03㎡ 타입도 포함하므로 같은 기준
MAIN_AREA = 55      # 대표 가격은 55㎡ 이상 거래를 먼저 쓰고, 없을 때만 더 작은 타입을 쓴다
ROWS = 1000


class ApiError(Exception):
    pass


def parse(xml):
    try:
        root = ET.fromstring(xml)
    except ET.ParseError:
        raise ApiError("XML이 아닌 응답") from None
    code = (root.findtext(".//resultCode") or root.findtext(".//returnReasonCode") or "").strip()
    if code.strip("0"):
        msg = root.findtext(".//errMsg") or root.findtext(".//returnAuthMsg") or root.findtext(".//resultMsg") or ""
        raise ApiError(f"API 오류 {code} {msg.strip()}")
    if root.find(".//body") is None:
        raise ApiError("응답에 body가 없음")
    rows = [{c.tag: (c.text or "").strip() for c in it} for it in root.iter("item")]
    return rows, int(root.findtext(".//totalCount") or 0)


def call(key, ym, page):
    q = urllib.parse.urlencode({"serviceKey": key, "LAWD_CD": SIGUNGU, "DEAL_YMD": ym,
                                "pageNo": page, "numOfRows": ROWS})
    for _ in range(15):  # 해외에서는 접속이 절반쯤 끊긴다. 되면 1초 안에 답하므로 짧게 여러 번 시도한다
        try:
            with urllib.request.urlopen(f"{URL}?{q}", timeout=8) as r:
                return parse(r.read())
        except urllib.error.HTTPError as e:
            try:
                parse(e.read())
                err = f"HTTP {e.code}"
            except (ApiError, OSError) as body:
                err = f"HTTP {e.code} {body}"
            if e.code in (400, 401, 403):
                break
        except ApiError as e:
            err = str(e)
            break
        except OSError as e:
            err = type(e).__name__
        time.sleep(0.5)
    raise ApiError(f"{ym}: {err}") from None


def month(key, ym):
    rows, total = call(key, ym, 1)
    page = 1
    while len(rows) < total:
        page += 1
        more, _ = call(key, ym, page)
        if not more:
            raise ApiError(f"{ym}: {total}건 중 {len(rows)}건만 받음")
        rows += more
    return rows


def months(today):
    y, m = today.year, today.month
    for _ in range(MONTHS):
        yield f"{y}{m:02d}"
        y, m = (y, m - 1) if m > 1 else (y - 1, 12)


def deal(r):
    won = lambda k: int((r.get(k) or "0").replace(",", ""))  # 만원
    return {"date": f"{int(r['dealYear'])}-{int(r['dealMonth']):02d}-{int(r['dealDay']):02d}",
            "deposit": won("deposit"), "rent": won("monthlyRent"), "area": float(r["excluUseAr"]),
            "floor": r.get("floor", ""), "type": r.get("contractType", "")}


def summarize(rows, match, today):
    out = {}
    for name, m in match.items():
        ds = [deal(r) for r in rows if r["umdNm"] == m["dong"] and r["aptNm"] in m["names"]
              and (not m.get("jibun") or r.get("jibun") == m["jibun"])]
        ds = sorted((d for d in ds if d["area"] <= MAX_AREA), key=lambda d: (d["date"], d["area"], d["deposit"]), reverse=True)
        jeonse = [d for d in ds if d["rent"] == 0]
        big = [d for d in jeonse if d["area"] >= MAIN_AREA]
        last = lambda t: next((d for d in big or jeonse if d["type"] == t), None)
        cut = (today - timedelta(days=30)).isoformat()
        out[name] = {"new": last("신규"), "renew": last("갱신"), "unknown": last(""),
                     "small": next((d for d in jeonse if d["area"] < MAIN_AREA and d["type"] == "신규"), None) if big else None,
                     "wolse": next((d for d in ds if d["rent"] > 0), None),
                     "jeonse30": sum(d["date"] >= cut for d in jeonse),
                     "wolse30": sum(d["date"] >= cut and d["rent"] > 0 for d in ds)}
    return out


def main():
    key = urllib.parse.unquote((os.environ.get("DATA_GO_KR_KEY") or os.environ.get("data_go_kr_key") or "").strip())
    if not key:
        sys.exit("환경변수 DATA_GO_KR_KEY 가 없습니다")
    now = datetime.now(timezone(timedelta(hours=9)))
    try:
        ex = ThreadPoolExecutor(3)
        try:
            rows = [r for part in ex.map(lambda ym: month(key, ym), months(now.date())) for r in part]
        finally:
            ex.shutdown(cancel_futures=True)  # 한 달이라도 실패하면 남은 요청은 하지 않는다
    except ApiError as e:
        sys.exit(f"받기 실패, 기존 파일 유지: {e}")
    if not rows:
        sys.exit("받은 거래가 0건이라 기존 파일 유지")
    if "--rows" in sys.argv:
        keep = ("umdNm", "aptNm", "jibun", "buildYear", "excluUseAr", "dealYear", "dealMonth", "dealDay",
                "deposit", "monthlyRent", "floor", "contractType")
        small = [{k: r.get(k, "") for k in keep} for r in rows if float(r["excluUseAr"]) <= MAX_AREA]
        (DATA / "rows.json").write_text("[\n" + ",\n".join(json.dumps(r, ensure_ascii=False) for r in small) + "\n]\n", "utf-8")
        print(f"전체 {len(rows)}건 중 {len(small)}건 저장")
        return
    match = json.loads((DATA / "match.json").read_text("utf-8"))
    places = summarize(rows, match, now.date())
    tmp = DATA / "deals.json.tmp"
    tmp.write_text(json.dumps({"updated": now.isoformat(timespec="minutes"), "places": places},
                              ensure_ascii=False, indent=1) + "\n", "utf-8")
    tmp.replace(DATA / "deals.json")
    print(f"거래 {len(rows)}건, 전세가 있는 단지 {sum(bool(p['new'] or p['renew'] or p['unknown']) for p in places.values())}/{len(places)}")


if __name__ == "__main__":
    main()
