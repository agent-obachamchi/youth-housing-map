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
 *   moveIn     입주 시기. 공고문의 '입주지정기간' 을 적고, 호실마다 다르면 배열에 차례로
 *   units      rent 는 "보증금 / 월세" (만원). 여러 조건이면 배열에 차례로
 *   homepage   단지 홈페이지. 없으면 빼면 됩니다(complexes.js 값이 있으면 그 주소를 씀).
 */

const COMMON_NOTES = [
  "만 19~39세 (공고일 기준)",
  "본인과 세대원 모두 무주택",
  "자동차 가액 4,542만원 이하",
  "일반공급 서류에 소득·자산 서류가 없어 심사도 없는 것으로 보입니다. 추론이니 공고문에서 확인하세요.",
];

const NOTICES = [
  {
    complex: "20000600", // 퀸즈W 청량리역
    noticeDate: "2026-12-31",
    supply: "타입별 예비자 200명 (청년·신혼)",
    apply: { start: "2027-01-04T00:00", end: "2027-01-05T23:00", text: "1/4~1/5 23시" },
    result: { at: "2027-01-06T17:00", text: "1/6 17시" },
    moveIn: ["별도 안내 (날짜 미정)"],
    units: [
      { type: "52A", size: "41.48㎡", rent: ["16,200 / 100", "18,200 / 92", "20,200 / 84"] },
      { type: "53A", size: "41.12㎡", rent: ["16,200 / 100", "18,200 / 92", "20,200 / 84"] },
    ],
    notes: [
      "보증금/월세는 셋 중 하나를 고릅니다.",
      "보증보험이 보증금 전액을 보장합니다(2027.6.7까지, 갱신 예정). 근저당은 0원입니다.",
    ],
    plans: [
      { type: "52A", file: "queensw-52a.png" },
      { type: "53A", file: "queensw-53a.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6963&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=bf3772249a334915b39d76aa0ee5c6ed&fileSn=1",
    homepage: "https://www.queensw.com",
  },
  {
    complex: "20000525", // 루체스테이션
    noticeDate: "2026-12-31",
    supply: "1세대 (청년·신혼, 2002호)",
    apply: { start: "2027-01-04T10:00", end: "2027-01-05T23:00", text: "1/4 10시~1/5 23시" },
    result: { at: "2027-01-07T17:00", text: "1/7 17시 예정" },
    moveIn: ["1/28~2/24 (그 전 입주도 협의 가능)"],
    units: [
      { type: "53B", size: "35.6㎡", rent: ["11,000 / 47.1"] },
    ],
    notes: [
      "보증보험이 보증금 전액을 보장합니다(2027.11.6까지, 갱신 예정). 근저당은 2.42억입니다.",
      "주차 공간이 부족해 SUV는 등록이 안 될 수 있습니다.",
    ],
    plans: [
      { type: "53B", file: "luce-53b.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6962&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=690e070049944aee8a023033c07b2d29&fileSn=1",
    homepage: "https://lucestation.com",
  },
  {
    complex: "20000359", // 동대문 영하우스
    noticeDate: "2026-12-31",
    supply: "4세대 (청년) · 특별공급 1세대 별도",
    apply: { start: "2027-01-04T08:00", end: "2027-01-05T23:00", text: "1/4 08시~1/5 23시" },
    result: { at: "2027-01-06T17:00", text: "1/6 17시" },
    moveIn: ["1/31~3/3 (호실마다 다를 수 있어 문의)"],
    units: [
      { type: "16형 701호", size: "16㎡", rent: ["3,700 / 45.5"] },
      { type: "16형 1202호", size: "16㎡", rent: ["3,700 / 47.3"] },
      { type: "18형 903호", size: "18㎡", rent: ["3,700 / 49.2"] },
      { type: "20형 409호", size: "20㎡", rent: ["3,700 / 49.2"] },
    ],
    notes: [
      "보증보험에 가입하지 않은 호실입니다. 보증금이 최우선변제금(5,500만원) 이하라는 이유이며, 미가입 동의서를 내야 합니다.",
      "근저당은 건물 전체 공동담보 146.04억입니다.",
      "호텔을 고친 건물이라 반려동물은 어렵습니다.",
    ],
    plans: [
      { type: "16형", file: "youngh-16.png" },
      { type: "18형 (903호 라인)", file: "youngh-18b.png" },
      { type: "20형", file: "youngh-20.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6961&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=9d4ea48cd80d473683902be30fbc7832&fileSn=1",
  },
  {
    complex: "20000607", // 미아 헤리츠타워
    noticeDate: "2026-12-31",
    supply: "타입별 예비자 1,000명",
    apply: { start: "2027-01-04T09:00", end: "2027-01-06T16:00", text: "1/4 09시~1/6 16시" },
    result: { at: "2027-01-07T17:00", text: "1/7 17시 예정" },
    moveIn: ["빈집이 나면 예비 순번대로 개별 연락"],
    units: [
      { type: "36 (청년·신혼)", size: "36.93㎡", rent: ["20,400 / 81", "24,500 / 65", "28,600 / 48"] },
      { type: "59 (신혼)", size: "59.88㎡", rent: ["29,400 / 117", "35,300 / 94", "41,200 / 70"] },
    ],
    notes: [
      "보증금/월세는 셋 중 하나를 고릅니다.",
      "보증보험이 보증금 전액을 보장합니다(2027.8.3까지, 갱신 예정). 근저당은 0원입니다.",
    ],
    plans: [
      { type: "36", file: "heritz-36.png" },
      { type: "59", file: "heritz-59.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6960&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=bfa619253a5142fc924f05d7219adee2&fileSn=1",
    homepage: "https://Heritz-Tower.com",
  },
  {
    complex: "20000363", // 서초꽃마을 주얼리
    noticeDate: "2026-12-31",
    supply: "4세대 · 특별공급 1세대 별도",
    apply: { start: "2027-01-04T10:00", end: "2027-01-04T17:00", text: "1/4 10시~17시" },
    result: { at: "2027-01-05T15:00", text: "1/5 15시" },
    moveIn: ["A 507호 2/12 (1월부터 가능)", "A 811호 2/22", "A 722호 3/31", "B 724호 3/31"],
    units: [
      { type: "A (청년) 3세대", size: "16.63㎡", rent: ["6,700 / 52.2"] },
      { type: "B (청년·신혼) 1세대", size: "30.89㎡", rent: ["8,800 / 81.2"] },
    ],
    notes: [
      "보증보험이 보증금 전액을 보장합니다(2027.4.29까지, 갱신 예정). 근저당은 A 1.27억, B 2.24억입니다.",
    ],
    plans: [
      { type: "A", file: "seocho-a.png" },
      { type: "B", file: "seocho-b.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6959&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=661186390fbe47c89cf5444f8fcb256a&fileSn=1",
    homepage: "https://seocho1502.qshop.ai",
  },
  {
    complex: "20000606", // 강변 스카이타워
    noticeDate: "2026-12-31",
    supply: "8세대 (신혼)",
    apply: { start: "2027-01-05T10:00", end: "2027-01-07T23:00", text: "1/5 10시~1/7 23시" },
    result: { at: "2027-01-11T15:00", text: "1/11 15시" },
    moveIn: ["1/26~2/26"],
    units: [
      { type: "36A 6세대", size: "36.76㎡", rent: ["11,800 / 66", "14,700 / 55", "17,700 / 45"] },
      { type: "39 2세대", size: "39.57㎡", rent: ["12,400 / 69", "15,500 / 58", "18,600 / 47"] },
    ],
    notes: [
      "신혼부부(예비 포함)만 신청할 수 있습니다.",
      "보증금/월세는 셋 중 하나를 고릅니다.",
      "보증보험이 보증금 전액을 보장합니다(2027.7.15까지, 갱신 예정). 근저당은 호실별 3.55~3.93억입니다.",
    ],
    plans: [
      { type: "36A", file: "skytower-36a.png" },
      { type: "39", file: "skytower-39.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6958&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=8ee795a271154132ab2e90e3ad4082b3&fileSn=1",
    homepage: "https://www.gangbyeonskytower.co.kr",
  },
  {
    complex: "20000611", // 공덕 이서
    noticeDate: "2026-12-31",
    supply: "6세대 (청년·신혼)",
    apply: { start: "2027-01-04T00:00", end: "2027-01-06T23:00", text: "1/4~1/6 23시" },
    result: { at: "2027-01-07T17:00", text: "1/7 17시" },
    moveIn: ["계약 일정에 따라 개별 안내"],
    units: [
      { type: "42", size: "42.57㎡", rent: ["14,560 / 124", "16,990 / 116", "19,410 / 107"] },
    ],
    notes: [
      "보증금/월세는 셋 중 하나를 고릅니다.",
      "보증보험이 보증금 전액을 보장합니다(2027.8.19까지, 갱신 예정). 근저당은 호실별 4.87~4.97억입니다.",
    ],
    plans: [
      { type: "42", file: "eseo-42.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6957&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=1956ae975ee44321bad529bb5b996e63&fileSn=1",
    homepage: "https://eseo314.com",
  },
  {
    complex: "20000586", // 세이지움 상봉
    noticeDate: "2026-12-31",
    supply: "예비자 100명 (신혼)",
    apply: { start: "2027-01-04T00:00", end: "2027-01-07T23:00", text: "1/4~1/7 23시" },
    result: { at: "2027-01-11T17:00", text: "1/11 17시" },
    moveIn: ["빈집이 나면 예비 순번대로 개별 연락"],
    units: [
      { type: "62", size: "48.99㎡", rent: ["7,000 / 103", "10,500 / 90", "14,100 / 77"] },
    ],
    notes: [
      "신혼부부(예비 포함)만 신청할 수 있습니다.",
      "보증금/월세는 셋 중 하나를 고릅니다.",
      "보증보험이 보증금 전액을 보장합니다(2028.10.22까지, 갱신 예정). 근저당은 2.51억입니다.",
    ],
    plans: [
      { type: "62", file: "seizium-62.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6956&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=b195f7d184534db392e5f6a288a6d268&fileSn=1",
    homepage: "https://seizium-sb.com",
  },
  {
    complex: "20000412", // 포르투나블루
    noticeDate: "2026-12-31",
    supply: "4세대 (청년) · 특별공급 1세대 별도",
    apply: { start: "2027-01-01T00:00", end: "2027-01-04T23:00", text: "1/1~1/4 23시" },
    result: { at: "2027-01-06T11:00", text: "1/6 11시" },
    moveIn: ["305호 1/30~2/6", "507호 계약 후~1/29", "606호 1/4~1/29", "805호 1/5~1/29"],
    units: [
      { type: "B 305·507·805호", size: "20.46㎡", rent: ["9,830 / 38.5"] },
      { type: "B 606호", size: "20.46㎡", rent: ["9,910 / 38.5"] },
    ],
    notes: [
      "보증보험이 보증금 전액을 보장합니다(2028.3.7까지, 갱신 예정). 근저당은 99.6억(전 호실 동일)입니다.",
      "평면도는 누리집 호수 배치도의 5~8호 라인(20B) 도면입니다. 도면에는 20.03㎡로 적혀 있습니다.",
    ],
    plans: [
      { type: "20B", file: "fortuna-20b.png" },
    ],
    notice: "https://soco.seoul.go.kr/youth/bbs/BMSR00015/view.do?optn1=2026-12-31&boardId=6955&menuNo=400008",
    pdf: "https://soco.seoul.go.kr/coHouse/cmmn/file/fileDown.do?atchFileId=33f8a669cdf442cf8d2122ef08e6a71b&fileSn=1",
    homepage: "https://sejee000.cafe24.com/",
  },
  {
    complex: "20000364", // 천호한강청년주택
    noticeDate: "2026-12-24",
    supply: "3세대",
    apply: { start: "2026-12-28T00:00", end: "2026-12-30T23:00", text: "12/28~12/30 23시" },
    result: { at: "2026-12-31T10:00", text: "12/31 10시" },
    moveIn: ["A 508호 1/30~2/25", "B 1013호 2/22~2/26", "D 1409호 4/26~4/30"],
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
    moveIn: ["빈집이 나면 예비 순번대로 개별 연락"],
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
    moveIn: ["2/19~3/12"],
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
    moveIn: ["예비 순번대로 개별 연락 (계약 후 35일 안에 입주)"],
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
    moveIn: ["1/2~2/19 (공고문의 시작 연도 2026은 오타로 보임)"],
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
    moveIn: ["2/1부터 협의"],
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
    moveIn: ["1101호 1/30", "1604호 2/2", "704호 2/9"],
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
