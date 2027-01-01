#!/usr/bin/env python3
"""청년안심주택 누리집의 단지 목록에서 complexes.js 에 없는 단지만 추가합니다.

이미 있는 단지는 절대 고치지 않습니다(위치 고정). 좌표를 못 찾은 단지는 추가하지 않고
이름만 알려 주므로, 위치를 확인해 직접 넣으면 됩니다.

사용법: python3 tools/add_new_complexes.py
"""
import functools
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

FILE = Path(__file__).resolve().parent.parent / "complexes.js"
BASE = "https://soco.seoul.go.kr/youth/pgm/home/yohome/"
UA = {"User-Agent": "Mozilla/5.0 (compatible; youth-housing-map/1.0)"}


def get(url, data=None):
    body = urllib.parse.urlencode(data).encode() if data is not None else None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, body, UA), timeout=40) as r:
                return json.load(r)
        except (OSError, ValueError):
            if attempt == 3:
                raise
            time.sleep(3 * (attempt + 1))


def site_list():
    rows, page = [], 1
    while True:
        d = get(BASE + "yoHomeListJson.json", {
            "pageNum": page, "rowCount": 50, "searchPresale": "", "searchTheme": "", "searchMovinHoman": "",
            "searchHouseType": "", "searchHouseForm": "", "searchAdresGu": "", "searchSil": "", "searchWrd": ""})
        rows += d["resultList"]
        if page >= d["maxpage"]:
            if len(rows) != d["listCnt"]:
                sys.exit(f"목록 수가 맞지 않습니다: {len(rows)} / {d['listCnt']}")
            return rows
        page += 1


@functools.cache
def search_map(word):
    return get(BASE + "maplist.json", {"searchWrd": word, "xpos": "", "ypos": ""})["mapResultList"]


def map_row(row):
    """지도용 데이터(좌표, 역, 세대수, 홈페이지)를 찾습니다. 빈 검색은 최근 단지 50곳을 줍니다."""
    for word in ("", row["homeName"].strip(), row["homeName"].split("역 ", 1)[-1].strip()):
        for m in search_map(word):
            if m["homeCode"] == row["homeCode"]:
                return m
    return {}


def osm(address):
    q = urllib.parse.urlencode({"q": address, "format": "jsonv2", "countrycodes": "kr", "limit": 1})
    time.sleep(1.1)  # Nominatim 이용 규칙: 초당 1회 이하
    r = get("https://nominatim.openstreetmap.org/search?" + q)
    # 번지까지 맞은 결과만 씁니다. 길이나 동 단위 결과는 위치가 틀릴 수 있습니다.
    number = re.search(r"[\d-]+$", address)
    if r and number and number.group() in [p.strip() for p in r[0]["display_name"].split(",")]:
        return float(r[0]["lat"]), float(r[0]["lon"])
    return None


def main():
    text = FILE.read_text("utf-8")
    start = text.index("const COMPLEXES = ") + len("const COMPLEXES = ")
    saved = json.loads(text[start:].rstrip().rstrip(";"))
    known = {c["id"] for c in saved}
    added, missing = [], []
    for row in site_list():
        code = str(row["homeCode"])
        if code in known or "다수 단지" in (row["adres"] or ""):  # 여러 단지를 묶은 공공임대 공고는 제외
            continue
        m = map_row(row)
        address = " ".join((m.get("adres") or row["adres"]).split("(")[0].split())
        address = "서울 " + re.sub(r"^서울(특별시|시)?\s+", "", address)
        lat, lng, source = m.get("ypos"), m.get("xpos"), "soco"
        if not (lat and lng):
            found = osm(address)
            if not found:
                missing.append(f"{code} {row['homeName']} | {address}")
                continue
            (lat, lng), source = found, "osm"
        lat, lng = round(float(lat), 7), round(float(lng), 7)
        if not (37.4 < lat < 37.72 and 126.75 < lng < 127.2):
            missing.append(f"{code} {row['homeName']} | {address} | 서울 밖 좌표 {lat}, {lng}")
            continue
        homepage = (m.get("homepage") or "").strip()
        added.append({
            "id": code,
            "name": " ".join(row["homeName"].split()),
            "address": address,
            "lat": lat, "lng": lng, "source": source,
            "subway": " ".join((m.get("optionSubway") or "").split()),
            "households": str(m.get("scaleTot") or ""),
            "homepage": homepage if homepage.startswith("http") else ("https://" + homepage if "." in homepage else ""),
        })
    if added:
        new = ",\n".join(json.dumps(c, ensure_ascii=False) for c in added)
        FILE.write_text(text.rstrip().removesuffix("];").rstrip() + ",\n" + new + "\n];\n", "utf-8")
    print(f"추가 {len(added)}곳, 전체 {len(saved) + len(added)}곳")
    for c in added:
        print("  +", c["id"], c["name"], "|", c["address"], "|", c["lat"], c["lng"], c["source"])
    for line in missing:
        print("  좌표 없음:", line)


if __name__ == "__main__":
    main()
