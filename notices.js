/*
 * 일반공급 공고입니다. 매주 새 공고가 뜨면 이 파일만 고칩니다.
 *
 * 새 공고 추가하기
 *   1. python3 tools/list_new_notices.py 로 아직 없는 공고를 찾습니다.
 *   2. NOTICES 안의 { ... } 한 덩어리를 복사해 맨 위에 붙여 넣고 값을 바꿉니다.
 *      같은 단지에 공고가 여럿이면 noticeDate 가 가장 늦은 것이 보입니다. 지난 공고는 지우지 않아도 됩니다.
 *   3. 평면도 사진은 floorplans/ 폴더에 올리고 plans 에 파일 이름을 적습니다. 없으면 plans: [].
 *
 * 필드
 *   complex    complexes.js 의 단지 id (위치·주소·역·홈페이지는 그쪽 값을 씁니다)
 *   noticeDate 공고일
 *   apply      start/end 는 접수 상태를 자동 계산하는 한국 시간, text 는 화면에 보이는 글
 *              자정 마감(24시)은 다음 날 00:00 으로 적습니다.
 *   result     at 은 발표 시각, text 는 화면에 보이는 글
 *   units      rent 는 "보증금 / 월세" (만원). 여러 조건이면 배열에 차례로
 *   homepage   단지 홈페이지. 없으면 빼면 됩니다(complexes.js 값이 있으면 그 주소를 씀).
 */

const COMMON_NOTES = [
  "만 19~39세 (12/24 기준)",
  "본인과 세대원 모두 무주택",
  "자동차 가액 4,542만원 이하",
  "일반공급 서류에 소득·자산 서류가 없어 심사도 없는 것으로 보입니다. 추론이니 공고문에서 확인하세요.",
];

const NOTICES = [
  {
    complex: "20000364", // 천호한강청년주택
    noticeDate: "2026-12-24",
    supply: "3세대",
    apply: { start: "2026-12-28T00:00", end: "2026-12-30T23:00", text: "12/28~12/30 23시" },
    result: { at: "2026-12-31T10:00", text: "12/31 10시" },
    units: [
      { type: "A", size: "14㎡", rent: ["6,146 / 32.6"] },
      { type: "B", size: "20㎡", rent: ["9,220 / 42.0"] },
      { type: "D", size: "33㎡", rent: ["9,425 / 54.9"] },
    ],
    notes: [
      "보증보험이 보증금 일부만 보장합니다. 근저당은 1.07~2.41억입니다.",
      "단지 홈페이지는 접속이 안 됐습니다.",
    ],
    plans: [
      { type: "A", file: "cheonho-a.png" },
      { type: "B", file: "cheonho-b.png" },
      { type: "D", file: "cheonho-d.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-24&boardId=6947&menuNo=400008&pageIndex=1&searchCondition=&searchKeyword=",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=8ba2476247174612aeb083132cb9633f&fileSn=1",
  },
  {
    complex: "20000597", // 에이트플레이스
    noticeDate: "2026-12-24",
    supply: "타입별 예비자 200명",
    apply: { start: "2026-12-28T00:00", end: "2026-12-30T23:00", text: "12/28~12/30 23시" },
    result: { at: "2027-01-04T17:00", text: "1/4 17시" },
    units: [
      { type: "1인A", size: "18㎡", rent: ["5,600 / 47부터"] },
      { type: "1인B", size: "20㎡", rent: ["6,000 / 49부터"] },
      { type: "39S (청년·신혼)", size: "40㎡", rent: ["9,300 / 78부터"] },
    ],
    plans: [
      { type: "1인A", file: "eightplace-1a.png" },
      { type: "1인B", file: "eightplace-1b.png" },
      { type: "39S", file: "eightplace-39s.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-24&boardId=6953&menuNo=400008&pageIndex=1&searchCondition=&searchKeyword=",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=9c749ab6050c4f6ca52c10fc14b6132e&fileSn=1",
    homepage: "https://8-place.com/",
  },
  {
    complex: "20000573", // 어반허브 서울스테이션
    noticeDate: "2026-12-24",
    supply: "1세대",
    apply: { start: "2027-01-06T09:00", end: "2027-01-08T17:00", text: "1/6 09시~1/8 17시" },
    result: { at: "2027-01-12T14:00", text: "1/12 14시" },
    units: [
      { type: "35형", size: "35㎡", rent: ["10,240 / 68.3", "11,520 / 63.4", "12,800 / 57.4"] },
    ],
    notes: ["보증금/월세는 셋 중 하나를 고릅니다."],
    plans: [{ type: "35형", file: "urbanhub-35.png" }],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-24&boardId=6952&menuNo=400008&pageIndex=1&searchCondition=&searchKeyword=",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=5bfa8ab4d88e46c7be7026115dca8934&fileSn=1",
    homepage: "https://www.urbanhub25.com",
  },
  {
    complex: "20000357", // 휘경제이스카이시티
    noticeDate: "2026-12-24",
    supply: "타입별 예비자 50명",
    apply: { start: "2026-12-28T00:00", end: "2026-12-29T00:00", text: "12/28 하루" },
    result: { at: "2026-12-30T16:00", text: "12/30 16시" },
    units: [
      { type: "B", size: "17㎡", rent: ["8,500 / 53.6부터"] },
      { type: "G", size: "22㎡", rent: ["9,500 / 60.2"] },
      { type: "B1", size: "29㎡", rent: ["9,118 / 75.4"] },
      { type: "A (청년·신혼)", size: "30㎡", rent: ["9,505 / 78.4부터"] },
      { type: "C", size: "32㎡", rent: ["9,876 / 81.5"] },
    ],
    plans: [
      { type: "A", file: "hwigyeong-a.png" },
      { type: "B", file: "hwigyeong-b.png" },
      { type: "B1", file: "hwigyeong-b1.png" },
      { type: "C", file: "hwigyeong-c.png" },
      { type: "G", file: "hwigyeong-g.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-24&boardId=6949&menuNo=400008&pageIndex=1&searchCondition=&searchKeyword=",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=12a9681e9f3d49d9acd4a412802aa80c&fileSn=1",
    homepage: "https://www.hgjskycity.com",
  },
  {
    complex: "20000603", // 상봉생활
    noticeDate: "2026-12-24",
    supply: "22세대 (청년·신혼)",
    apply: { start: "2026-12-28T00:00", end: "2026-12-29T18:00", text: "12/28~12/29 18시" },
    result: { at: "2026-12-30T15:00", text: "12/30 15시" },
    units: [
      { type: "54형", size: "43.61㎡", rent: ["12,810 / 107부터"] },
      { type: "57형", size: "39.66㎡", rent: ["11,670 / 97부터"] },
    ],
    plans: [],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-24&boardId=6954&menuNo=400008&pageIndex=1&searchCondition=&searchKeyword=",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=e6e0e19f921d4a4882b944fb593e41f7&fileSn=1",
    homepage: "https://sangbonglife.co.kr",
  },
  {
    complex: "20000588", // 유니트125
    noticeDate: "2026-12-24",
    supply: "1세대",
    apply: { start: "2026-12-28T00:00", end: "2026-12-30T00:00", text: "12/28~12/29 24시" },
    result: { at: "2026-12-30T12:00", text: "12/30 12시" },
    units: [
      { type: "18B", size: "18.05㎡", rent: ["6,620 / 66", "8,820 / 57", "11,030 / 47"] },
    ],
    notes: [
      "보증금/월세는 셋 중 하나를 고릅니다.",
      "근저당은 1.16억입니다.",
      "지방세 과세증명서(2023~2026년)는 주민센터나 구청에서 떼야 한다고 안내돼 있습니다.",
    ],
    plans: [{ type: "18B", file: "unit125-18b.png" }],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-24&boardId=6948&menuNo=400008&pageIndex=1&searchCondition=&searchKeyword=",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=256014ba9af448d4ac982561b83fd893&fileSn=1",
    homepage: "https://unit125.shineui.kr",
  },
  {
    complex: "20000436", // 스타타워
    noticeDate: "2026-12-24",
    supply: "3세대",
    apply: { start: "2026-12-28T00:00", end: "2026-12-29T18:00", text: "12/28~12/29 18시" },
    result: { at: "2026-12-31T14:00", text: "12/31 14시" },
    units: [
      { type: "호실 1", size: "30㎡", rent: ["9,000 / 79.95"] },
      { type: "호실 2", size: "30㎡", rent: ["15,450 / 54.67"] },
      { type: "호실 3", size: "30㎡", rent: ["18,050 / 41.95"] },
    ],
    notes: ["호실마다 근저당이 약 1억입니다."],
    plans: [{ type: "30형", file: "startower-30.png" }],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-24&boardId=6951&menuNo=400008&pageIndex=1&searchCondition=&searchKeyword=",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=0cf90177af52499f804d7da441859712&fileSn=1",
  },
];
