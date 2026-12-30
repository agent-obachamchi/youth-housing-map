# 서울 청년안심주택 지도

지도 보기: https://agent-obachamchi.github.io/youth-housing-map/

서울시 청년안심주택 전체 단지를 OpenStreetMap 지도에 표시하고, 일반공급 공고가 있는 단지는 금액·일정·평면도·공고 링크를 보여 주는 정적 웹페이지입니다.

| 파일 | 내용 | 언제 고치나 |
| --- | --- | --- |
| `complexes.js` | 전체 단지의 고정 위치 | 새 단지가 생겼을 때 추가만 |
| `notices.js` | 일반공급 공고 | 매주 |
| `floorplans/` | 평면도 사진 | 공고를 넣을 때 |

## 매주 갱신

```sh
python3 tools/add_new_complexes.py   # 누리집에 새로 올라온 단지만 complexes.js 에 추가
python3 tools/list_new_notices.py    # notices.js 에 없는 공고 목록 보기
```

그다음 새 일반공급 공고를 `notices.js`에 넣습니다. 방법은 파일 맨 위에 있습니다. 접수 상태(접수 전·접수 중·마감)는 자동으로 바뀝니다.

롯데건설 엘리스 홈페이지는 자동 접속을 막고 있어 스크립트로 읽지 않습니다. 엘리스 공고는 사람이 확인한 내용을 `notices.js`에 넣습니다.

## 보기와 배포

빌드 과정이 없어 `index.html`을 열면 바로 보입니다. GitHub Pages는 Settings → Pages → "Deploy from a branch"에서 브랜치와 `/ (root)`를 고르면 됩니다.
