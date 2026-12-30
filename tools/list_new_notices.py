#!/usr/bin/env python3
"""누리집 모집공고 중 notices.js 에 없는 공고를 보여 줍니다. 파일은 고치지 않습니다.

사용법: python3 tools/list_new_notices.py [시작일 YYYY-MM-DD]
시작일을 안 쓰면 notices.js 의 가장 늦은 공고일부터 봅니다.
특별공급만 있는 공고도 나오므로, 공고문에서 일반공급이 있는지 확인하고 넣으세요.
"""
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

text = (Path(__file__).resolve().parent.parent / "notices.js").read_text("utf-8")
known = set(re.findall(r"boardId=(\d+)", text))
since = sys.argv[1] if len(sys.argv) > 1 else max(re.findall(r'noticeDate: "([\d-]+)"', text))
SITE = "https://soco.seoul.go.kr"

page, found = 1, 0
while True:
    body = urllib.parse.urlencode({"bbsId": "BMSR00015", "pageIndex": page, "searchAdresGu": "",
                                   "searchCondition": "", "searchKeyword": ""}).encode()
    req = urllib.request.Request(SITE + "/youth/pgm/home/yohome/bbsListJson.json", body,
                                 {"User-Agent": "Mozilla/5.0 (compatible; youth-housing-map/1.0)"})
    with urllib.request.urlopen(req, timeout=40) as r:
        data = json.load(r)
    rows = data["resultList"]
    for n in rows:
        if n["optn1"] >= since and str(n["boardId"]) not in known:
            found += 1
            print(f"{n['optn1']} {n['nttSj']} (청약 시작 {n['optn4']})")
            print(f"  공고 {SITE}/youth/bbs/BMSR00015/view.do?optn1={n['optn1']}&boardId={n['boardId']}&menuNo=400008")
            print(f"  PDF  {SITE}/coHouse/cmmn/file/fileDown.do?atchFileId={n['atchFileId']}&fileSn=1")
    # 고정 공고가 날짜 순서를 어길 수 있어, 한 쪽이 모두 오래됐을 때만 멈춥니다.
    if not rows or all(n["optn1"] < since for n in rows) or page >= data["pagingInfo"]["totPage"]:
        break
    page += 1
print(f"{since} 이후 notices.js 에 없는 공고 {found}건")
