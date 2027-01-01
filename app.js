const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const time = (s) => new Date(s + ":00+09:00").getTime(); // notices.js 의 시각은 한국 시간

// 단지마다 가장 최근 공고 하나를 붙입니다.
const latest = {};
for (const n of NOTICES) {
  if (!latest[n.complex] || n.noticeDate > latest[n.complex].noticeDate) latest[n.complex] = n;
}
const HOMES = COMPLEXES.map((c) => ({ ...c, notice: latest[c.id], gu: c.address.split(" ")[1],
  soco: !c.id.startsWith("elyes-"), // 청년안심주택 누리집에 있는 단지
  elyes: c.homepage.includes("elyes.co.kr"), // 롯데건설 엘리스가 운영하는 단지
}));

function status({ notice: n, elyes }) {
  if (!n) return { key: "none", label: elyes ? "홈페이지 확인" : "공고 없음", order: 3 };
  const now = Date.now();
  if (now < time(n.apply.start)) return { key: "soon", label: "접수 전", order: 1 };
  if (now < time(n.apply.end)) return { key: "open", label: "접수 중", order: 0 };
  return { key: "closed", label: now < time(n.result.at) ? "접수 마감" : "발표 시각 지남", order: 2 };
}

const map = L.map("map", { zoomSnap: 0.5 });
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);
const bounds = L.latLngBounds(HOMES.map((h) => [h.lat, h.lng]));
const showAll = () => map.fitBounds(bounds, { padding: [30, 30] });
showAll();

// 공고가 있는 단지는 큰 핀, 없는 단지는 작은 핀
function icon(h, on) {
  const s = status(h);
  const w = s.key === "none" ? 18 : 30;
  const height = (w * 4) / 3;
  return L.divIcon({
    className: `pin ${s.key}${on ? " on" : ""}`,
    iconSize: [w, height],
    iconAnchor: [w / 2 - h.shift, height],
    tooltipAnchor: [w / 2 + h.shift, -height * 0.65],
    html: `<svg width="${w}" height="${height}" viewBox="0 0 30 40" aria-hidden="true"><path d="M15 39C15 39 28 23 28 14A13 13 0 1 0 2 14C2 23 15 39 15 39Z" fill="currentColor" stroke="#fff" stroke-width="2"/><circle cx="15" cy="14" r="5" fill="#fff"/></svg>`,
  });
}

const markers = {};
const seen = {};
for (const h of HOMES) {
  // 누리집 좌표가 똑같은 단지끼리 핀이 포개지지 않게 옆으로 조금 옮겨 그립니다.
  const key = `${h.lat},${h.lng}`;
  h.shift = (seen[key] = (seen[key] ?? -1) + 1) * 18;
  const s = status(h);
  markers[h.id] = L.marker([h.lat, h.lng], { icon: icon(h), alt: `${h.name} (${s.label})`, zIndexOffset: 1000 * (3 - s.order) })
    .on("click", () => open(h.id))
    .addTo(map);
}

// 넓게 볼 때는 이름표가 겹치므로 핀에 올렸을 때만, 확대하면 늘 보여 줍니다.
let labelled;
function labels() {
  const on = map.getZoom() >= 14;
  if (on === labelled) return;
  labelled = on;
  for (const h of HOMES) markers[h.id].unbindTooltip().bindTooltip(esc(h.name), { permanent: on, direction: "right" });
}
map.on("zoomend", labels);
labels();

let selected;
function mark(h) {
  for (const x of [selected, h]) {
    if (x) markers[x.id].setIcon(icon(x, x === h)).setZIndexOffset(x === h ? 9000 : 1000 * (3 - status(x).order));
  }
  selected = h;
}

const panel = $("#panel");
let query = "";

function item(h) {
  const s = status(h);
  const n = h.notice;
  return `<li><button type="button" data-id="${esc(h.id)}">
    <span class="row"><strong>${esc(h.name)}</strong>${n ? `<span class="status ${s.key}">${s.label}</span>` : ""}</span>
    <span class="sub">${n ? `${esc(h.gu)}<br>청약 ${esc(n.apply.text)} · 발표 ${esc(n.result.text)}` : esc(h.address)}</span>
  </button></li>`;
}

function renderResults() {
  const words = query.trim().toLowerCase().split(/\s+/);
  const hit = HOMES.filter((h) => words.every((w) => `${h.name} ${h.address} ${h.subway} ${h.elyes ? "롯데건설 엘리스 elyes" : ""}`.toLowerCase().includes(w)));
  const noticed = hit.filter((h) => h.notice)
    .sort((a, b) => status(a).order - status(b).order || time(a.notice.apply.end) - time(b.notice.apply.end));
  const rest = hit.filter((h) => !h.notice).sort((a, b) => a.gu.localeCompare(b.gu, "ko") || a.name.localeCompare(b.name, "ko"));
  $("#results").innerHTML =
    (noticed.length ? `<h2>일반공급 공고 ${noticed.length}곳</h2><ul class="list">${noticed.map(item).join("")}</ul>` : "") +
    (rest.length ? `<h2>다른 단지 ${rest.length}곳</h2><ul class="list">${rest.map(item).join("")}</ul>` : "") +
    (hit.length ? "" : "<p>맞는 단지가 없습니다. 구, 역, 단지 이름으로 찾아 보세요.</p>");
}

function renderList() {
  panel.innerHTML = `
    <h1>서울 청년안심주택 지도</h1>
    <p class="sub">청년안심주택 ${HOMES.filter((h) => h.soco).length}곳과 롯데건설 엘리스 단지 ${HOMES.filter((h) => !h.soco).length}곳입니다. 큰 핀은 일반공급 공고가 있는 단지이고, 누르면 금액, 일정, 평면도가 나옵니다.</p>
    <input type="search" id="q" placeholder="구, 역, 단지 이름" aria-label="단지 찾기" value="${esc(query)}">
    <div id="results"></div>
    <h2>공통 자격</h2>
    <ul class="notes sub">${COMMON_NOTES.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>`;
  renderResults();
}

const link = (url, text) => (url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${text}</a>` : "");

const APPROX = { notice: "공고문 위치도를 보고 찍어", estimate: "도로명 번호로 어림해 찍어" };

function renderDetail(h) {
  const s = status(h);
  const n = h.notice;
  const info = `https://soco.seoul.go.kr/youth/pgm/home/yohome/view.do?menuNo=400002&homeCode=${h.id}`;
  const homepage = n?.homepage || h.homepage;
  const plans = n?.plans || [];
  panel.innerHTML = `
    <button type="button" class="back">← 전체 단지</button>
    <div class="row"><h1>${esc(h.name)}</h1><span class="status ${s.key}">${s.label}</span></div>
    <p class="sub">${esc(h.address)}${h.subway ? `<br>${esc(h.subway)}` : ""}${h.households ? `<br>전체 ${esc(h.households)}세대` : ""}</p>
    ${APPROX[h.source] ? `<p class="sub">핀은 ${APPROX[h.source]} 수십 m 차이가 날 수 있습니다.</p>` : ""}
    ${n ? `<dl><dt>공고</dt><dd>${esc(n.noticeDate)}</dd><dt>모집</dt><dd>${esc(n.supply)}</dd><dt>청약</dt><dd>${esc(n.apply.text)}</dd><dt>발표</dt><dd>${esc(n.result.text)}</dd>${n.moveIn?.length ? `<dt>입주</dt><dd>${n.moveIn.map(esc).join("<br>")}</dd>` : ""}</dl>` : ""}
    <div class="links">${n ? link(n.notice, "공고 보기") + link(n.pdf, "공고문 PDF") : ""}${link(homepage, h.elyes ? "엘리스 홈페이지" : "홈페이지")}${h.soco ? link(info, "단지 정보") : ""}</div>
    ${h.elyes ? '<p class="empty">롯데건설 엘리스 운영 단지입니다. 공실·추가모집 공고는 엘리스 홈페이지에만 올라올 수 있으니 거기서 확인하세요.</p>' : ""}
    ${n ? `<h2>금액 (만원)</h2>
    <table><thead><tr><th>타입</th><th>면적</th><th>보증금 / 월세</th></tr></thead><tbody>
      ${n.units.map((u) => `<tr><td>${esc(u.type)}</td><td>${esc(u.size)}</td><td>${u.rent.map(esc).join("<br>")}</td></tr>`).join("")}
    </tbody></table>
    ${n.notes?.length ? `<h2>확인할 점</h2><ul class="notes">${n.notes.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
    <h2>평면도</h2>
    ${plans.map((p) => `<figure><figcaption>${esc(p.type)}</figcaption>
      <button type="button" data-plan="floorplans/${esc(p.file)}"><img src="floorplans/${esc(p.file)}" alt="${esc(h.name)} ${esc(p.type)} 평면도"></button></figure>`).join("")
      || "<p>평면도 사진이 없습니다. 홈페이지나 단지 정보에서 확인하세요.</p>"}`
    : h.elyes ? "" : '<p class="empty">이 지도에 등록된 일반공급 공고가 없습니다.</p>'}`;
}

// 선택한 단지는 주소의 #id 로 기억해서 뒤로 가기와 링크 공유가 됩니다.
function open(id) {
  if (location.hash === "#" + id) route();
  else location.hash = id;
}
let first = true;
function route() {
  const h = HOMES.find((x) => x.id === location.hash.slice(1));
  mark(h);
  if (h) {
    renderDetail(h);
    map.setView([h.lat, h.lng], Math.max(map.getZoom(), 16), { animate: !first });
  } else {
    renderList();
    if (!first) showAll();
  }
  first = false;
  panel.scrollTop = 0;
}

const viewer = $("#viewer");
panel.addEventListener("input", (e) => { if (e.target.id === "q") { query = e.target.value; renderResults(); } });
panel.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.id) open(b.dataset.id);
  else if (b.dataset.plan) {
    $("img", viewer).src = b.dataset.plan;
    $("img", viewer).alt = $("img", b).alt;
    viewer.showModal();
  } else location.hash = "";
});
viewer.addEventListener("click", (e) => { if (e.target.tagName !== "IMG") viewer.close(); });
window.addEventListener("hashchange", route);
route();
