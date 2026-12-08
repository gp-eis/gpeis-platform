// GP FRIENDS mock site. Everything is made up and saved only in this browser (localStorage).
(function () {
'use strict';

const KEY = 'gpf-demo-v2';
const PROGS = {
  lgr: { name: "Let's Go Readers", short: 'Readers', cls: 'lgr' },
  pbl: { name: 'Start PBL', short: 'Start PBL', cls: 'pbl' },
  fm: { name: 'Fresh Math', short: 'Fresh Math', cls: 'fm' },
  rd: { name: '독서', short: '독서', cls: 'rd' },
  gppis: { name: 'GPPIS 화상', short: 'GPPIS', cls: 'rd' },
};
const DONGS = ['잠실본동', '잠실2동', '잠실3동', '잠실4동', '잠실6동', '잠실7동', '신천동', '풍납1동', '풍납2동', '송파1동', '송파2동', '석촌동', '삼전동',
  '방이1동', '방이2동', '오륜동', '오금동', '가락본동', '가락1동', '가락2동', '문정1동', '문정2동', '장지동', '위례동', '거여1동', '거여2동', '마천1동', '마천2동'];
const AGES = ['5세', '6세', '7세', '초1', '초2', '초3'];
const GROUP = [0, 100000, 140000, 180000, 200000];
const BOOK = 35000;
const SUBJ = ['영어', '수학', '독서(한국어)'];
const AGEG = ['유치원 (5–7세)', '초등 1–3학년'];
// GP suggests programmes from the subjects at approval; GP decides
const SUGGEST = { '영어': ['lgr', 'pbl'], '수학': ['fm'], '독서(한국어)': ['rd'] };
const suggestProgs = (t) => [...new Set((t.subj || []).flatMap((x) => SUGGEST[x] || []))];

function seed() {
  const fam = (id, parent, dong, kid, age, host) => ({ id, parent, phone: '010-0000-' + String(1000 + Math.floor(Math.random() * 8999)), dong, host: !!host, kids: [{ id: id + 'k', name: kid, age }] });
  return {
    families: [
      fam('f1', '지우 엄마', '잠실3동', '지우', '6세', true), fam('f2', '하준 아빠', '잠실3동', '하준', '6세'), fam('f3', '민서 엄마', '잠실3동', '민서', '7세'),
      fam('f10', '서준 엄마', '잠실3동', '서준', '6세'), fam('f11', '하윤 엄마', '잠실3동', '하윤', '7세'), fam('f12', '지아 엄마', '잠실3동', '지아', '7세'),
      fam('f4', '유나 엄마', '방이2동', '유나', '7세', true), fam('f5', '도윤 엄마', '방이2동', '도윤', '6세'), fam('f6', '시우 아빠', '방이2동', '시우', '7세'),
      fam('f7', '아린 엄마', '오금동', '아린', '초2', true), fam('f8', '민준 엄마', '잠실2동', '민준', '초1'), fam('f9', '준서 엄마', '잠실6동', '준서', '초3'),
      fam('f13', '하린 엄마', '위례동', '하린', '초1', true), fam('f14', '은우 아빠', '위례동', '은우', '초1'),
    ],
    teachers: [
      { id: 't1', name: 'Emily', visa: 'F-6', home: true, subj: ['영어'], progs: ['lgr', 'pbl'], ages: '5세–초2', dongs: '잠실2·3동, 신천동', times: '평일 15–19시', exp: '영어유치원 4년', status: 'active', steps: {} },
      { id: 't2', name: 'Daniel', visa: 'F-4', home: true, subj: ['수학', '영어'], progs: ['fm', 'lgr'], ages: '6세–초3', dongs: '방이·오금·위례', times: '화·목 오후, 토 오전', exp: '초등 방과후 3년', status: 'active', steps: {} },
      { id: 't3', name: '김하늘', visa: '대한민국', home: true, subj: ['영어', '독서(한국어)'], progs: ['pbl', 'rd'], ages: '5세–초3', dongs: '오금동, 가락동', times: '평일 오후, 토 오전', exp: '유치원 교사 6년', status: 'active', steps: {} },
      { id: 't4', name: 'Sarah Kim', visa: 'F-6', home: true, subj: ['영어'], progs: [], ages: '유치원 (5–7세), 초등 1–3학년', dongs: '잠실3동, 신천동', times: '평일 15–19시, 토 오전', exp: '영어유치원 3년, 방과후 2년', cert: 'TESOL', status: 'pending', steps: { apply: '12월 9일', docs: '12월 14일', interview: '12월 16일' } },
      { id: 't5', name: 'James Park', visa: 'E-2', home: false, subj: ['영어'], progs: [], ages: '초등 1–3학년', dongs: '잠실', times: '평일 저녁', exp: '어학원 2년', status: 'pending', steps: { apply: '12월 10일' } },
    ],
    classes: [
      { id: 'c1', prog: 'lgr', name: '루비 A반', dong: '잠실3동', day: '화', time: '15:00', place: 'home', host: 'f1', min: 3, max: 4, start: '2027-03-02', teacher: 't1', status: 'confirmed', kids: ['f1k', 'f3k', 'f10k', 'f11k'], lessons: [], departed: null },
      { id: 'c2', prog: 'lgr', name: '루비 B반', dong: '잠실3동', day: '목', time: '16:00', place: 'home', host: 'f12', min: 3, max: 4, start: '2027-03-04', teacher: 't1', status: 'open', kids: ['f2k', 'f12k'], lessons: [], departed: null },
      { id: 'c3', prog: 'pbl', name: '공원 레인저', dong: '오금동', day: '토', time: '10:00', place: 'home', host: 'f7', min: 2, max: 4, start: '2027-03-06', teacher: 't3', status: 'open', kids: ['f7k'], lessons: [], departed: null },
      { id: 'c4', prog: 'fm', name: '꼭짓점 반', dong: '위례동', day: '화', time: '17:00', place: 'home', host: 'f13', min: 2, max: 4, start: '2027-03-02', teacher: 't2', status: 'confirmed', kids: ['f13k', 'f14k'], lessons: [], departed: null },
    ],
    requests: [
      { id: 'r1', type: 'wish', fam: 'f8', kid: 'f8k', prog: 'lgr', when: '평일 4시 이후', size: '상관없음', at: '오늘 10:12', status: 'new' },
      { id: 'r2', type: 'wish', fam: 'f4', kid: 'f4k', prog: 'fm', when: '토요일 오전', size: '1:3–1:4', host: true, at: '어제 09:40', status: 'new' },
      { id: 'r3', type: 'wish', fam: 'f5', kid: 'f5k', prog: 'fm', when: '토요일 오전', size: '상관없음', at: '어제 21:05', status: 'new' },
      { id: 'r4', type: 'wish', fam: 'f6', kid: 'f6k', prog: 'fm', when: '주말', size: '상관없음', at: '12월 7일', status: 'new' },
      { id: 'r5', type: 'wish', fam: 'f9', kid: 'f9k', prog: 'gppis', when: '월·수 저녁', size: '1:4', place: 'video', at: '12월 6일', status: 'new' },
    ],
    chats: {
      c1: [
        { by: 'gp', text: '루비 A반에 오신 것을 환영합니다! 3월 2일에 시작해요.' },
        { by: 'f1', text: '첫 수업 전에 교재를 받을 수 있나요?' },
        { by: 'gp', text: '네, 2월 넷째 주에 택배로 보내드려요.' },
        { by: 't1', text: "Hello! I'm excited to meet everyone 😊" },
      ],
      c2: [{ by: 'gp', text: '루비 B반 모집 중입니다. 1명만 더 모이면 확정돼요!' }],
      c4: [{ by: 'gp', text: '꼭짓점 반이 확정되었습니다. 3월 2일에 만나요!' }],
    },
    notices: [],
    me: { parent: 'f1', dong: '잠실3동', teacher: 't1', admin: false, adminStep: 0 },
    seq: 100,
  };
}

let db;
try { db = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { db = seed(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage off: keep in memory */ } };
const nid = (p) => p + (++db.seq);

// ---------- inside the GPEIS platform (friends/index.html?embed=1&as=parent|teacher|admin) ----------
// The platform has already logged the person in, so the demo bar, the GP FRIENDS sign-in and the admin code are skipped.
const EMB = new URLSearchParams(location.search);
const EMBED = EMB.get('embed') === '1';
if (EMBED) {
  document.documentElement.classList.add('embed');
  const as = EMB.get('as');
  if (as === 'parent') {
    const f = db.families.find((x) => x.id === 'f1');
    if (EMB.get('name')) f.parent = EMB.get('name');
    if (EMB.get('kid')) f.kids[0].name = EMB.get('kid');
    db.me.parent = 'f1'; db.me.sso = true; db.me.dong = db.me.dong || f.dong;
  }
  if (as === 'admin') { db.me.admin = true; db.me.adminStep = 0; document.documentElement.classList.add('embed-admin'); }
  if (as === 'teacher' && EMB.get('pc')) db.me.tpc = EMB.get('pc') === '1';
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage off */ }
}

// ---------- helpers ----------
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const won = (n) => n.toLocaleString('ko-KR') + '원';
const fam = (id) => db.families.find((f) => f.id === id);
const kid = (kidId) => { for (const f of db.families) { const k = f.kids.find((x) => x.id === kidId); if (k) return Object.assign({ fam: f }, k); } return null; };
const teacher = (id) => db.teachers.find((t) => t.id === id);
const cls = (id) => db.classes.find((c) => c.id === id);
const prog = (p) => `<span class="prog ${PROGS[p].cls}">${PROGS[p].short}</span>`;
const seats = (n, max) => '<span class="seats">' + Array.from({ length: max }, (_, i) => `<i class="${i < n ? '' : 'e'}"></i>`).join('') + '</span>';
const perChild = (n) => (n ? GROUP[Math.min(n, 4)] / Math.min(n, 4) : GROUP[1]);
const share = (n) => (n <= 1 ? 0.5 : 0.6);
const STATUS = { open: ['모집 중', 'wait'], confirmed: ['확정', 'ok'], cancel: ['취소', 'bad'] };
const stPill = (c) => `<span class="pill ${STATUS[c.status][1]}">${STATUS[c.status][0]}</span>`;
const placeName = (c) => (c.place === 'video' ? '화상 (GPPIS)' : '가정 방문');
const now = () => { const d = new Date(); return (d.getHours() < 12 ? '오전 ' : '오후 ') + ((d.getHours() + 11) % 12 + 1) + ':' + String(d.getMinutes()).padStart(2, '0'); };
const dateKo = (s) => { const [y, m, d] = s.split('-').map(Number); return `${m}월 ${d}일`; };

function notify(to, title, text) {
  db.notices.unshift({ to, title, text, at: now(), fresh: true });
  save();
}

// ---------- demo bar + alimtalk panel ----------
function demobar(route) {
  const on = (p) => (route.startsWith(p) ? 'on' : '');
  $('#demobar').innerHTML = `<b>시안 사이트</b> 보기:
    <a class="${route === '/' ? 'on' : ''}" href="#/">첫 화면</a>
    <a class="${on('/p') && db.me.parent ? 'on' : ''}" href="#/p" data-as="f1">학부모 (지우 엄마)</a>
    <a class="${on('/p') && !db.me.parent ? 'on' : ''}" href="#/p" data-as="new">새 학부모</a>
    <a class="${on('/t') && !route.startsWith('/t/apply') ? 'on' : ''}" href="#/t">선생님 (Emily)</a>
    <a class="${on('/t/apply') ? 'on' : ''}" href="#/t/apply">새 선생님 지원</a>
    <a class="${on('/admin') ? 'on' : ''}" href="#/admin">관리자 (GP 본사)</a>
    <span class="sp"></span><span>이름·숫자는 모두 예시 · 이 브라우저에만 저장</span>
    <button id="reset">처음부터 다시</button>`;
  $('#demobar').querySelectorAll('[data-as]').forEach((a) => a.addEventListener('click', () => {
    if (a.dataset.as === 'new') { db.me.parent = null; db.me.dong = null; db.me.sso = false; }
    else { db.me.parent = 'f1'; db.me.dong = '잠실3동'; }
    save();
  }));
  $('#reset').onclick = () => { if (confirm('예시 데이터를 처음 상태로 되돌릴까요?')) { db = seed(); save(); location.hash = '#/'; render(); } };
}
let kmin = (() => { try { return localStorage.getItem('gpf-kmin') === '1'; } catch (e) { return false; } })();   // stays folded across pages and reloads
function kpanel() {
  const list = db.notices.slice(0, 20).map((n) => `<div class="kk ${n.fresh ? 'new' : ''}"><div class="kh">알림톡 <span>→ ${esc(n.to)}</span></div><div class="kb">${esc(n.text)}</div><div class="kt">${esc(n.at)}</div></div>`).join('');
  $('#kpanel').className = 'kpanel' + (kmin ? ' min' : '');
  $('#kpanel').innerHTML = `<header><span>📱 알림톡 미리보기 (실제로 보내지 않음) · ${db.notices.length}</span><button id="kt">${kmin ? '펼치기' : '접기'}</button></header>
   <div class="kl">${list || '<div class="empty">아직 보낸 알림톡이 없어요.<br>신청·확정·출발을 누르면 여기에 떠요.</div>'}</div>`;
  $('#kt').onclick = () => { kmin = !kmin; try { localStorage.setItem('gpf-kmin', kmin ? '1' : '0'); } catch (e) {} kpanel(); };
  if (db.notices.some((n) => n.fresh)) { db.notices.forEach((n) => (n.fresh = false)); save(); }
}

// ---------- router ----------
function render() {
  const route = (location.hash || '#/').slice(1) || '/';
  const parts = route.split('?')[0].split('/').filter(Boolean);
  const q = new URLSearchParams(route.split('?')[1] || '');
  if (q.get('pc')) { db.me.tpc = q.get('pc') === '1'; save(); }
  demobar(route);
  let html = '';
  if (!parts.length) html = landing();
  else if (parts[0] === 'p') html = parent(parts, q);
  else if (parts[0] === 't') html = teacherView(parts, q);
  else if (parts[0] === 'admin') html = admin(parts, q);
  else html = landing();
  $('#app').innerHTML = html;
  bind(parts, q);
  kpanel();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

// ---------- landing ----------
function landing() {
  return `<div class="land">
   <div class="hero"><div><div class="eyebrow">GPEIS · GP FRIENDS</div><h1>우리 동네 친구와<br>함께 배워요</h1>
     <p style="opacity:.85;margin:0 0 22px">같은 동네, 비슷한 나이의 아이들이 검증된 GP 선생님과 1~4명 소그룹으로 만납니다. 선생님이 집으로 찾아가요.</p>
     <a class="btn p" href="#/p" style="background:#e9b949;border-color:#e9b949;color:#26306a">우리 동네 수업 찾기</a> &nbsp;
     <a class="btn" href="#/t/apply" style="background:transparent;color:#fff;border-color:#8a93c4">선생님 지원</a></div>
     <div class="pic"><img src="img/gerry-wave.png" alt=""><img src="img/penny-wave.png" alt=""></div></div>
   <div class="steps">
     <div><b>1 · 동네 고르기</b>정확한 주소 대신 동네만</div>
     <div><b>2 · 수업 신청</b>모집 중인 반 또는 희망 등록</div>
     <div><b>3 · 인원이 모이면 확정</b>알림톡으로 알려드려요</div>
     <div><b>4 · 선생님 방문</b>주 1회, 1~4명 소그룹</div>
   </div></div>
   <p class="muted" style="text-align:center;font-size:12.5px">관리자 페이지는 메뉴에 없고 따로 주소로 들어갑니다 (예: gpeis.co.kr/admin) · 위 노란 줄에서 바로 가기</p>`;
}

// ---------- parent ----------
function phone(title, body, nav, back) {
  return `<div class="wrap"><div class="stage"><div class="phone">
   <div class="ph-top">${back ? `<a href="${back}">‹</a>` : ''}<b style="flex:1">${title}</b>${nav === 'p' && db.me.dong ? `<a class="dong" href="#/p/dong">📍 ${esc(db.me.dong)} ▾</a>` : ''}${nav === 't' ? '<button class="btn s" data-tpc="1" title="같은 주소, 컴퓨터에서는 넓게 보여요">💻 PC로 보기</button>' : ''}</div>
   <div class="ph-body">${body}</div>
   ${nav === 'p' ? pnav() : nav === 't' ? tnav() : ''}
  </div></div></div>`;
}
function pnav() {
  const r = location.hash;
  const a = (h, t) => `<a href="${h}" class="${r === h || (h === '#/p' && (r === '#/p' || r === '')) ? 'on' : ''}">${t}</a>`;
  return `<div class="ph-nav">${a('#/p', '수업 찾기')}${a('#/p/mine', '내 신청')}${a('#/p/chats', '채팅')}${a('#/p/wish', '희망 등록')}</div>`;
}
function myKids() { const f = fam(db.me.parent); return f ? f.kids.map((k) => k.id) : []; }

function parent(parts, q) {
  if (!db.me.parent && !db.me.sso) return phone('GP FRIENDS 로그인', `
    <div style="text-align:center;padding:30px 6px 10px"><div style="font-size:22px;font-weight:700">GP FRIENDS</div><p class="muted">GPEIS 계정 하나로 로그인해요</p></div>
    <div class="sso"><button data-sso style="background:#fee500;color:#191600">카카오로 시작하기</button><button data-sso style="background:#03c75a;color:#fff">네이버로 시작하기</button><button data-sso style="background:#fff;border:1px solid var(--line)">Google로 시작하기</button></div>
    <p class="muted" style="font-size:12px;margin-top:18px">시안: 아무 버튼이나 누르면 로그인돼요. 실제로는 GPEIS 플랫폼과 같은 로그인입니다.</p>`, null);
  if (!db.me.dong || parts[1] === 'dong') return phone('우리 동네 고르기', `
    <p style="margin:4px 0 10px">서울특별시 · <b>송파구</b> <span class="muted" style="font-size:12px">(1단계 지역)</span></p>
    <p class="muted" style="font-size:12.5px;margin:0 0 10px">정확한 주소 대신 동네만 골라요.</p>
    <div class="chips">${DONGS.map((d) => `<button data-dong="${d}" class="${d === db.me.dong ? 'on' : ''}">${d}</button>`).join('')}</div>`, null, db.me.dong ? '#/p' : null);
  const sub = parts[1];
  if (sub === 'apply') return pApply(parts[2]);
  if (sub === 'wish') return pWish();
  if (sub === 'mine') return pMine();
  if (sub === 'chats') return pChats();
  if (sub === 'chat') return pChat(parts[2]);
  return pList(q);
}
function classCard(c, forParent) {
  const n = c.kids.length, full = n >= c.max, t = teacher(c.teacher);
  const mine = c.kids.some((k) => myKids().includes(k));
  const pending = db.requests.some((r) => r.cls === c.id && r.fam === db.me.parent && r.status === 'new');
  let btn = `<a class="btn p s" href="#/p/apply/${c.id}">신청</a>`;
  if (mine) btn = `<span class="pill ok">우리 아이 반</span>`;
  else if (pending) btn = `<span class="pill wait">신청 완료 · GP 확인 중</span>`;
  else if (full) btn = `<span class="btn s">대기 신청</span>`;
  const priceNow = perChild(Math.max(n + (mine || pending ? 0 : 1), 1));
  return `<div class="cls">${prog(c.prog)}<div class="t">${esc(c.name)} · ${esc(c.dong)}</div>
    <div class="m">매주 ${c.day} ${c.time} · ${placeName(c)} · ${dateKo(c.start)} 시작${t ? ' · ' + esc(t.name) + ' 선생님' : ''}</div>
    <div class="b"><span>${seats(n, c.max)}<b>${n}/${c.max}명</b> ${c.status === 'confirmed' ? '<span class="pill ok">확정</span>' : n < c.min ? `<span class="muted" style="font-size:12px">${c.min - n}명 더 모이면 확정</span>` : ''}</span>${btn}</div>
    ${forParent ? `<div class="m" style="margin-top:6px">아이당 ${won(priceNow)} / 1시간${n + 1 < 4 ? ' → 4명이면 50,000원' : ''} · 교재 월 ${won(BOOK)}</div>` : ''}</div>`;
}
function pList(q) {
  const all = q.get('all') === '1';
  const list = db.classes.filter((c) => c.status !== 'cancel' && (all || c.dong === db.me.dong));
  return phone('GP FRIENDS', `
    <div class="chips" style="margin-bottom:10px"><button data-go="#/p" class="${all ? '' : 'on'}">우리 동네</button><button data-go="#/p?all=1" class="${all ? 'on' : ''}">송파 전체</button></div>
    ${list.map((c) => classCard(c, true)).join('') || `<div class="cls"><div class="t">${esc(db.me.dong)}에는 아직 모집 중인 반이 없어요</div><div class="m">희망 수업을 남기면 같은 동네 친구가 모일 때 GP가 반을 열어요.</div></div>`}
    <div style="text-align:center;margin-top:12px"><a class="btn" href="#/p/wish">원하는 수업이 없어요 → 희망 등록</a></div>`, 'p');
}
function parentFields(f) {
  const k = f && f.kids[0];
  return `<label class="fld"><span>보호자 이름</span><input name="parent" value="${esc(f ? f.parent : '')}" placeholder="예: 김지현"></label>
    <label class="fld"><span>휴대폰 번호 (문자 인증)</span><input name="phone" value="${esc(f ? f.phone : '')}" placeholder="010-0000-0000"></label>
    <label class="fld"><span>아이 이름 또는 별명</span><input name="kid" value="${esc(k ? k.name : '')}" placeholder="예: 서아"></label>
    <label class="fld"><span>나이·학년</span><select name="age">${AGES.map((a) => `<option ${k && k.age === a ? 'selected' : ''}>${a}</option>`).join('')}</select></label>
    <label class="fld"><span>다니는 유치원·학교 (선택)</span><input name="school" placeholder="예: 잠실 ○○유치원"></label>
    <label class="chk"><input type="checkbox" name="host" ${f && f.host ? 'checked' : ''}> 우리 집에서 수업할 수 있어요 (호스트 가정)</label>
    <label class="chk"><input type="checkbox" name="a1" ${f ? 'checked' : ''}> [필수] 개인정보 수집·이용 동의</label>
    <label class="chk"><input type="checkbox" name="a2" ${f ? 'checked' : ''}> [필수] 만 14세 미만 아이의 보호자(법정대리인) 동의</label>
    <label class="chk"><input type="checkbox" name="a3"> [선택] 새 수업 소식 받기</label>
    <div class="err" id="err"></div>`;
}
function pApply(cid) {
  const c = cls(cid); if (!c) return pList(new URLSearchParams());
  const f = fam(db.me.parent);
  return phone(esc(c.name) + ' 신청', `${classCard(c, true)}<form id="applyF">${parentFields(f)}<button class="big" type="submit">신청하기</button></form>`, 'p', '#/p');
}
function pWish() {
  const f = fam(db.me.parent);
  return phone('희망 수업 등록', `<p class="muted" style="font-size:12.5px;margin:0 0 10px">같은 동네·비슷한 나이 친구가 모이면 GP가 새 반을 열고 알려드려요.</p>
    <form id="wishF">
    <label class="fld"><span>프로그램</span><select name="prog">${Object.keys(PROGS).map((p) => `<option value="${p}">${PROGS[p].name}</option>`).join('')}</select></label>
    <label class="fld"><span>원하는 요일·시간</span><input name="when" placeholder="예: 토요일 오전, 평일 4시 이후"></label>
    <label class="fld"><span>원하는 인원</span><select name="size"><option>상관없음</option><option>1:1</option><option>1:2</option><option>1:3–1:4</option></select></label>
    ${parentFields(f)}<button class="big" type="submit">희망 등록</button></form>`, 'p', '#/p');
}
function pMine() {
  const f = fam(db.me.parent);
  if (!f) return phone('내 신청', '<div class="cls"><div class="t">아직 신청한 수업이 없어요</div><div class="m">수업 찾기에서 신청하거나 희망 수업을 등록해 보세요.</div></div>', 'p');
  const ids = f.kids.map((k) => k.id);
  const inCls = db.classes.filter((c) => c.kids.some((k) => ids.includes(k)));
  const reqs = db.requests.filter((r) => r.fam === f.id && r.status !== 'done');
  return phone('내 신청', `
    ${inCls.map((c) => `<div class="cls">${prog(c.prog)}<div class="t">${esc(c.name)} · ${esc(c.dong)}</div>
      <div class="m">매주 ${c.day} ${c.time} · ${esc((teacher(c.teacher) || {}).name || '')} 선생님</div>
      <div class="b"><span>${seats(c.kids.length, c.max)}${c.kids.length}/${c.max}명 ${stPill(c)}</span><a class="btn s" href="#/p/chat/${c.id}">반 채팅</a></div>
      <div class="m" style="margin-top:6px">${c.status === 'confirmed' ? `첫 수업 ${dateKo(c.start)} · 아이당 ${won(perChild(c.kids.length))} × 4회 + 교재 ${won(BOOK)}` : `${Math.max(c.min - c.kids.length, 0)}명 더 모이면 확정돼요`}</div></div>`).join('')}
    ${reqs.map((r) => `<div class="cls">${prog(r.prog)}<div class="t">${r.type === 'wish' ? '희망 등록' : esc((cls(r.cls) || {}).name) + ' 신청'}</div><div class="m">${[kid(r.kid).name, r.when, r.at].filter(Boolean).map(esc).join(' · ')}</div><div class="b"><span class="pill wait">GP 확인 중</span></div></div>`).join('')}
    ${!inCls.length && !reqs.length ? '<div class="cls"><div class="t">아직 신청한 수업이 없어요</div></div>' : ''}`, 'p');
}
function pChats() {
  const ids = myKids();
  const list = db.classes.filter((c) => c.kids.some((k) => ids.includes(k)));
  return phone('채팅', list.map((c) => { const m = (db.chats[c.id] || []).slice(-1)[0]; return `<a class="cls" style="display:block;text-decoration:none;color:inherit" href="#/p/chat/${c.id}">${prog(c.prog)}<div class="t">${esc(c.name)} 채팅</div><div class="m">${m ? esc(m.text) : '아직 메시지가 없어요'}</div></a>`; }).join('') || '<div class="cls"><div class="t">반에 들어가면 채팅이 열려요</div><div class="m">GP와 선생님이 함께 있는 반 채팅입니다.</div></div>', 'p');
}
function chatBox(cid, me) {
  const msgs = db.chats[cid] || [];
  const who = (m) => {
    if (m.by === 'gp') return ['gp', 'GP FRIENDS'];
    if (m.by.startsWith('t')) return ['t', (teacher(m.by) || {}).name + ' 선생님'];
    const f = fam(m.by); return [m.by === me ? 'me' : '', f ? f.parent : '학부모'];
  };
  return `<div class="chat" id="chat">${msgs.map((m) => { const [c, n] = who(m); return `<div class="msg ${c === 'me' || (me === 'gp' && c === 'gp') ? (c === 'gp' ? 'gp' : 'me') : c}"><small>${esc(n)}${m.by === me ? ' (나)' : ''}</small>${esc(m.text)}</div>`; }).join('')}
    <div class="sys">🔒 전화번호는 서로 보이지 않아요 · 대화는 GP가 함께 봅니다</div></div>
    <form class="chatin" id="chatF" data-cid="${cid}" data-me="${me}"><input name="t" placeholder="메시지 입력…" autocomplete="off"><button class="btn p s">보내기</button></form>`;
}
function pChat(cid) {
  const c = cls(cid);
  return phone(esc(c.name) + ' 채팅', chatBox(cid, db.me.parent), 'p', '#/p/chats');
}

// ---------- teacher ----------
function tnav() {
  const r = location.hash;
  const a = (h, t) => `<a href="${h}" class="${r === h ? 'on' : ''}">${t}</a>`;
  return `<div class="ph-nav">${a('#/t', '내 수업')}${a('#/t/chats', '반 채팅')}${a('#/t/me', '내 정보')}</div>`;
}
function teacherView(parts) {
  if (parts[1] === 'apply') return tApply();
  const me = teacher(db.me.teacher);
  const mine = db.classes.filter((c) => c.teacher === me.id && c.status !== 'cancel');
  if (db.me.tpc) return tDesk(parts, me, mine);
  if (parts[1] === 'chats') return phone('반 채팅', mine.map((c) => `<a class="cls" style="display:block;text-decoration:none;color:inherit" href="#/t/chat/${c.id}">${prog(c.prog)}<div class="t">${esc(c.name)}</div><div class="m">${esc(((db.chats[c.id] || []).slice(-1)[0] || {}).text || '')}</div></a>`).join(''), 't');
  if (parts[1] === 'chat') return phone(esc(cls(parts[2]).name) + ' 채팅', chatBox(parts[2], me.id), 't', '#/t/chats');
  if (parts[1] === 'me') {
    const conf = mine.filter((c) => c.status === 'confirmed');
    const pay = conf.reduce((s, c) => s + GROUP[Math.min(c.kids.length, 4)] * 4 * share(c.kids.length), 0);
    return phone('내 정보', `<div class="lesson"><b>${esc(me.name)}</b> · ${esc(me.visa)} <span class="pill ok">가정 방문 가능</span><div class="muted" style="font-size:12.5px;margin-top:6px">${esc(me.ages)} · ${esc(me.dongs)} · ${esc(me.times)}</div></div>
      <div class="lesson"><b>3월 예상 수입</b><div style="font-size:24px;font-weight:700;margin-top:4px">${won(Math.round(pay))}</div><div class="muted" style="font-size:12.5px">확정 반 ${conf.length}개 · 주 1회 × 4회 · 2명 이상 6:4, 1명 5:5</div></div>`, 't');
  }
  if (parts[1] === 'end') {
    return phone('수업 기록', tEnd(cls(parts[2])), 't', '#/t');
  }
  if (parts[1] === 'week') return phone('이번 주', tWeekList(mine), 't', '#/t');
  return phone('오늘 수업', tLessons(mine), 't');
}
function tLessons(mine) {
  const conf = mine.filter((c) => c.status === 'confirmed');
  return `
    ${conf.map((c) => {
      const h = fam(c.host);
      const doneToday = c.lessons.length && c.lessons[c.lessons.length - 1].today;
      return `<div class="lesson"><div class="muted" style="font-size:12.5px">${c.id === 'c1' ? '오늘' : '다음 수업 · ' + c.day + '요일'} ${c.time} · ${esc(c.dong)}</div>
        <div style="font-weight:700;margin:2px 0">${prog(c.prog)} ${esc(c.name)}</div>
        <div class="muted" style="font-size:12.5px">${c.kids.map((k) => esc(kid(k).name)).join(' · ')} (${c.kids.length}명)</div>
        <div style="font-size:12.5px;margin-top:6px">📍 ${h ? esc(h.parent.replace(/ (엄마|아빠)$/, '')) + '네 · ' : ''}○○아파트 1○○동 <span class="muted">(수업 날만 보임)</span></div>
        ${doneToday ? '<button class="big done" disabled>✓ 오늘 수업 기록 보냄</button>'
          : c.departed ? `<button class="big done" disabled>✓ 출발 알림 보냄 · ${esc(c.departed)}</button><a class="btn" style="width:100%;justify-content:center;margin-top:8px" href="#/t/end/${c.id}">수업 끝 · 출석 남기기</a>`
          : `<button class="big g" data-depart="${c.id}">출발해요 🚶</button><div class="muted" style="font-size:11.5px;margin-top:6px;text-align:center">누르면 보호자에게 "${esc(teacher(c.teacher).name)} 선생님이 출발했어요" 알림톡</div>`}</div>`;
    }).join('') || '<div class="lesson">오늘 확정된 수업이 없어요.</div>'}
    ${mine.filter((c) => c.status === 'open').map((c) => `<div class="lesson" style="opacity:.75"><div class="muted" style="font-size:12.5px">모집 중 · 매주 ${c.day} ${c.time}</div><b>${prog(c.prog)} ${esc(c.name)}</b> <span class="muted" style="font-size:12.5px">${c.kids.length}/${c.max}명</span></div>`).join('')}`;
}
function tEnd(c) {
  return `<div class="lesson">${prog(c.prog)} <b>${esc(c.name)}</b><div class="muted" style="font-size:12.5px">오늘 ${c.time}</div></div>
     <form id="endF" data-cid="${c.id}"><div class="lesson"><b style="font-size:13px">출석</b>${c.kids.map((k) => `<label class="chk"><input type="checkbox" name="att" value="${k}" checked> ${esc(kid(k).name)}</label>`).join('')}</div>
     <label class="fld"><span>한 줄 메모 (보호자에게 알림톡으로 가요)</span><input name="note" value="Great job today! We read 'Fox in a Box' and everyone spoke in full sentences."></label>
     <button class="big g" type="submit">수업 끝 · 기록 보내기</button></form>`;
}
const DAYS = ['월', '화', '수', '목', '금', '토'];
function tFree(t, d, h) {
  // rough reading of the teacher's own "가능한 시간" line, for shading only
  const m = (t.times || '').match(/(\d+)\s*[–-]\s*(\d+)\s*시/);
  const from = m ? +m[1] : 15, to = m ? +m[2] : 19;
  const wk = /평일/.test(t.times || '') && d !== '토' && h >= from && h < to;
  const sat = /토/.test(t.times || '') && d === '토' && h < 13;
  return wk || sat;
}
function tWeekList(mine) {
  return DAYS.map((d) => { const cs = mine.filter((c) => c.day === d); return cs.length ? `<div class="lesson"><b>${d}요일</b>${cs.map((c) => `<div style="font-size:13px;margin-top:4px">${c.time} · ${prog(c.prog)} ${esc(c.name)} <span class="muted">${c.status === 'confirmed' ? '확정' : '모집 중 ' + c.kids.length + '/' + c.max}</span></div>`).join('')}</div>` : ''; }).join('') || '<div class="lesson">이번 주 수업이 없어요.</div>';
}
function tWeekGrid(me, mine) {
  const hours = [10, 11, 12, 13, 14, 15, 16, 17, 18];
  return `<table class="tt"><tr><th></th>${DAYS.map((d) => `<th>${d}</th>`).join('')}</tr>
   ${hours.map((h) => `<tr><td class="hr">${h}:00</td>${DAYS.map((d) => {
     const c = mine.find((x) => x.day === d && parseInt(x.time, 10) === h);
     if (c) return `<td><a class="blk ${c.status === 'confirmed' ? 'ok' : 'open'}" href="#/t/chat/${c.id}"><b>${esc(c.name)}</b><span>${esc(c.dong)} · ${c.status === 'confirmed' ? c.kids.length + '명 확정' : '모집 중 ' + c.kids.length + '/' + c.max}</span></a></td>`;
     return `<td class="${tFree(me, d, h) ? 'free' : ''}"></td>`;
   }).join('')}</tr>`).join('')}</table>
   <p class="muted" style="font-size:12px;margin:8px 0 0"><span class="sw free"></span> 내가 적은 가능한 시간 (${esc(me.times)}) · 칸을 누르면 그 반 채팅으로 가요</p>`;
}
function tSide(on, me) {
  const a = (k, t) => `<a class="${on === k ? 'on' : ''}" href="#/t${k ? '/' + k : ''}">${t}</a>`;
  return `<nav class="side"><div class="logo">GP FRIENDS</div><div class="role">선생님 · ${esc(me.name)}</div>
   ${a('', '오늘')}${a('week', '이번 주 시간표')}${a('chats', '반 채팅')}${a('me', '내 정보·수입')}
   <div class="out"><a href="#/t" data-tpc="0">📱 휴대폰 화면으로</a></div></nav>`;
}
function tPay(c) { const n = Math.min(c.kids.length, 4), m = GROUP[n] * 4; return { n, m, mine: Math.round(m * share(n)) }; }
function tDesk(parts, me, mine) {
  const s = parts[1] || '';
  const frame = (on, body) => `<div class="wrap"><div class="pcnote">💻 선생님 PC 화면 · 같은 주소로 들어가면 컴퓨터에서는 이렇게 넓게, 휴대폰에서는 폰 화면으로 보여요</div><div class="desk">${tSide(on, me)}<div class="main">${body}</div></div></div>`;
  const conf = mine.filter((c) => c.status === 'confirmed');
  const pay = conf.reduce((x, c) => x + tPay(c).mine, 0);
  if (s === 'week') return frame('week', `<div class="top"><h2>이번 주 시간표</h2><span class="muted">2027년 3월 첫째 주</span></div><div class="card">${tWeekGrid(me, mine)}</div>`);
  if (s === 'chats' || s === 'chat') {
    const cid = s === 'chat' ? parts[2] : (mine.find((c) => db.chats[c.id]) || mine[0] || {}).id;
    return frame('chats', `<div class="top"><h2>반 채팅</h2><span class="muted">GP가 모든 채팅에 함께 있어요 · 학부모 연락처는 보이지 않아요</span></div>
     <div class="grid2" style="grid-template-columns:260px 1fr"><div class="card" style="padding:8px">${mine.map((c) => `<a class="crow ${c.id === cid ? 'on' : ''}" href="#/t/chat/${c.id}">${prog(c.prog)} <b>${esc(c.name)}</b><span>${esc(((db.chats[c.id] || []).slice(-1)[0] || {}).text || '아직 메시지가 없어요')}</span></a>`).join('')}</div>
     <div class="card">${cid ? `<h3>${esc(cls(cid).name)} · ${esc(cls(cid).dong)}</h3>${chatBox(cid, me.id)}` : ''}</div></div>`);
  }
  if (s === 'me') return frame('me', `<div class="top"><h2>내 정보·수입</h2><span class="btn">3월 명세서 내려받기</span></div>
     <div class="grid2"><div class="card"><h3>3월 예상 수입</h3>
      <table><tr><th>반</th><th>인원</th><th>한 달 수업료</th><th>나눔</th><th>내 몫</th></tr>${conf.map((c) => { const x = tPay(c); return `<tr><td>${prog(c.prog)} ${esc(c.name)}</td><td>${x.n}명</td><td>${x.m.toLocaleString()}</td><td>${x.n === 1 ? '5 : 5' : '6 : 4'}</td><td><b>${x.mine.toLocaleString()}</b></td></tr>`; }).join('')}
      <tr><td colspan="4" style="text-align:right"><b>합계</b></td><td><b>${won(pay)}</b></td></tr></table>
      <p class="muted" style="font-size:12px;margin:8px 0 0">주 1회 × 4회 기준 · 모집 중인 반은 확정되면 더해져요</p></div>
     <div class="card"><h3>${esc(me.name)} <span class="pill blue">${esc(me.visa)}</span> ${me.home ? '<span class="pill ok">가정 방문 가능</span>' : ''}</h3>
      <dl class="kv"><dt>맡은 프로그램</dt><dd>${me.progs.map(prog).join(' ')}</dd><dt>과목</dt><dd>${esc((me.subj || []).join(' · '))}</dd><dt>나이</dt><dd>${esc(me.ages)}</dd><dt>동네</dt><dd>${esc(me.dongs)}</dd><dt>가능한 시간</dt><dd>${esc(me.times)}</dd><dt>경력</dt><dd>${esc(me.exp)}</dd></dl></div></div>`);
  if (s === 'end') return frame('', `<div class="top"><h2>수업 기록</h2></div><div class="card" style="max-width:560px">${tEnd(cls(parts[2]))}</div>`);
  const last = mine.filter((c) => db.chats[c.id]).map((c) => ({ c, m: db.chats[c.id].slice(-1)[0] }));
  return frame('', `<div class="top"><h2>오늘 · 3월 2일 (화)</h2><span class="muted">${esc(me.name)} 선생님, 안녕하세요</span></div>
    <div class="stats" style="grid-template-columns:repeat(3,1fr)"><div class="stat"><b>${conf.length}</b><span>확정된 반</span></div><div class="stat"><b>${mine.filter((c) => c.status === 'open').length}</b><span>모집 중인 반</span></div><a class="stat" href="#/t/me"><b>${won(pay)}</b><span>3월 예상 수입</span></a></div>
    <div class="grid2"><div>${tLessons(mine)}</div>
     <div><div class="card" style="margin-bottom:16px"><h3>이번 주 <a class="muted" style="font-size:12px;font-weight:400" href="#/t/week">시간표 크게 보기 ›</a></h3>${tWeekList(mine).replace(/class="lesson"/g, 'class="wk"')}</div>
      <div class="card"><h3>최근 채팅</h3>${last.map(({ c, m }) => `<a class="crow" href="#/t/chat/${c.id}"><b>${esc(c.name)}</b><span>${esc(m.text)}</span></a>`).join('') || '<p class="muted">새 채팅이 없어요</p>'}</div></div></div>`);
}
function tApply() {
  return phone('GP FRIENDS 선생님 지원', `<p class="muted" style="font-size:12.5px;margin:0 0 10px">GP가 서류 확인, 면접·시범 수업, 범죄경력 조회 후 등록합니다. 학부모 연락처는 공유되지 않아요.</p>
   <form id="tF">
   <label class="fld"><span>이름</span><input name="name" placeholder="예: Olivia Choi"></label>
   <label class="fld"><span>휴대폰</span><input name="phone" placeholder="010-0000-0000"></label>
   <label class="fld"><span>국적·체류 자격</span><select name="visa" id="visaSel"><option>F-6</option><option>F-4</option><option>F-5</option><option>F-2</option><option>대한민국</option><option>E-2</option></select></label>
   <div class="err" id="e2" style="color:var(--warn)"></div>
   <div class="fld"><span>가르칠 수 있는 과목 (모두 고르기)</span><div class="ticks">${SUBJ.map((x) => `<label><input type="checkbox" name="subj" value="${x}"><i>${x}</i></label>`).join('')}</div></div>
   <div class="fld"><span>가르칠 수 있는 나이</span><div class="ticks">${AGEG.map((x) => `<label><input type="checkbox" name="age" value="${x}"><i>${x}</i></label>`).join('')}</div></div>
   <p class="muted" style="font-size:11.5px;margin:-4px 0 10px">어떤 GP 프로그램(Let's Go Readers, Fresh Math 등)을 맡을지는 면접·교육 후 GP가 정해요.</p>
   <label class="fld"><span>활동 가능한 동네</span><input name="dongs" placeholder="예: 잠실3동, 신천동"></label>
   <label class="fld"><span>가능한 요일·시간</span><input name="times" placeholder="예: 평일 15–19시"></label>
   <label class="fld"><span>아이들을 가르친 경력</span><input name="exp" placeholder="기관, 기간, 나이대"></label>
   <label class="chk"><input type="checkbox" name="a1"> [필수] 개인정보 수집·이용 동의</label>
   <label class="chk"><input type="checkbox" name="a2"> [필수] 등록 전 성범죄·아동학대 범죄경력 조회 동의</label>
   <div class="err" id="err"></div>
   <button class="big" type="submit">지원하기</button></form>`, null, '#/');
}

// ---------- admin ----------
function adminLogin() {
  if (db.me.adminStep === 1) return `<div class="login"><div class="lock">🔒 GP 관리자 전용</div><h1>2단계 인증</h1>
    <p class="muted" style="margin:0">gp-admin@gpeis.co.kr 휴대폰으로 보낸 6자리 코드를 입력하세요.</p>
    <form id="codeF"><label>인증 코드</label><input class="code" name="code" value="482913" maxlength="6" inputmode="numeric">
    <div class="err" id="err"></div><button class="big" type="submit">확인</button></form>
    <p class="note">시안: 코드가 미리 들어가 있어요. 실제로는 문자나 인증 앱으로 받습니다.</p></div>`;
  return `<div class="login"><div class="lock">🔒 GP 관리자 전용</div><h1>GP FRIENDS 관리자</h1>
    <p class="muted" style="margin:0">gpeis.co.kr/admin · 학부모·선생님 메뉴에는 보이지 않는 주소입니다.</p>
    <form id="loginF"><label>GP 이메일</label><input name="email" value="gp-admin@gpeis.co.kr">
    <label>비밀번호</label><input name="pw" type="password" value="demo-password">
    <div class="err" id="err"></div><button class="big" type="submit">다음</button></form>
    <p class="note">· 카카오·네이버 로그인은 쓰지 않고 GP 계정 + 2단계 인증만 씁니다.<br>· 가족 정보를 열 때마다 누가, 언제 봤는지 기록됩니다.<br>· 처음에는 GP 본사만, 나중에 지사장 계정 추가.</p></div>`;
}
function side(on) {
  const n = { inbox: db.requests.filter((r) => r.status === 'new').length, t: db.teachers.filter((t) => t.status === 'pending').length };
  const a = (k, t, b) => `<a class="${on === k ? 'on' : ''}" href="#/admin${k ? '/' + k : ''}">${t}${b ? ` <b>${b}</b>` : ''}</a>`;
  return `<nav class="side"><div class="logo">GP FRIENDS</div><div class="role">관리자 · GP 본사</div>
   ${a('', '오늘')}${a('classes', '반 관리')}${a('inbox', '신청함', n.inbox)}${a('families', '학부모·아이')}${a('teachers', '선생님', n.t)}${a('chats', '문의함')}${a('money', '정산')}
   <div class="out"><a href="#/admin" data-logout>로그아웃</a></div></nav>`;
}
const desk = (on, body) => `<div class="wrap"><div class="desk">${side(on)}<div class="main">${body}</div></div></div>`;

function admin(parts, q) {
  if (!db.me.admin) return adminLogin();
  const s = parts[1] || '';
  if (s === 'classes') return desk('classes', aClasses());
  if (s === 'class') return desk('classes', aClass(parts[2]));
  if (s === 'inbox') return desk('inbox', aInbox());
  if (s === 'new') return desk('classes', aNew(q));
  if (s === 'teachers') return desk('teachers', aTeachers());
  if (s === 'families') return desk('families', aFamilies());
  if (s === 'chats') return desk('chats', aChats());
  if (s === 'chat') return desk('chats', aChats(parts[2]));
  if (s === 'money') return desk('money', aMoney());
  return desk('', aToday());
}
function wishGroups() {
  const g = {};
  db.requests.filter((r) => r.type === 'wish' && r.status === 'new' && r.place !== 'video').forEach((r) => { const k = fam(r.fam).dong + '|' + r.prog; (g[k] = g[k] || []).push(r); });
  return Object.entries(g).filter(([, v]) => v.length >= 2).map(([k, v]) => ({ dong: k.split('|')[0], prog: k.split('|')[1], reqs: v }));
}
function aToday() {
  const newReq = db.requests.filter((r) => r.status === 'new').length;
  const near = db.classes.filter((c) => c.status === 'open' && c.min - c.kids.length <= 1);
  const conf = db.classes.filter((c) => c.status === 'confirmed');
  const chats = Object.keys(db.chats).length;
  return `<div class="top"><h2>오늘 · 12월 8일 (화)</h2><span class="muted">지역: 송파구 전체 ▾</span></div>
   <div class="stats">
    <a class="stat ${newReq ? 'hot' : ''}" href="#/admin/inbox"><b>${newReq}</b><span>새 신청·희망</span></a>
    <a class="stat" href="#/admin/chats"><b>${chats}</b><span>반 채팅</span></a>
    <a class="stat" href="#/admin/classes"><b>${near.length}</b><span>확정까지 1명 이하</span></a>
    <a class="stat" href="#/admin/classes"><b>${conf.length}</b><span>확정된 반</span></a>
    <a class="stat" href="#/admin/teachers"><b>${db.teachers.filter((t) => t.status === 'pending').length}</b><span>승인 기다리는 선생님</span></a></div>
   <div class="grid2"><div class="card"><h3>오늘 수업</h3><table><tr><th>시간</th><th>반</th><th>동네</th><th>선생님</th><th>상태</th></tr>
    ${conf.map((c) => { const done = c.lessons.length && c.lessons[c.lessons.length - 1].today; return `<tr><td>${c.time}</td><td>${prog(c.prog)} <a href="#/admin/class/${c.id}">${esc(c.name)}</a></td><td>${esc(c.dong)}</td><td>${esc(teacher(c.teacher).name)}</td><td>${done ? '<span class="pill ok">수업 끝 · 기록 있음</span>' : c.departed ? `<span class="pill blue">출발함 · ${esc(c.departed)}</span>` : '<span class="pill grey">출발 전</span>'}</td></tr>`; }).join('')}</table></div>
   <div class="card"><h3>확정까지 1명 이하</h3>${near.map((c) => `<div class="list-row"><div>${seats(c.kids.length, c.max)}<a href="#/admin/class/${c.id}">${esc(c.name)}</a> · ${esc(c.dong)} <span class="muted">(최소 ${c.min})</span></div>${c.kids.length >= c.min ? '<span class="pill ok">확정 가능</span>' : '<span class="pill wait">1명 더</span>'}</div>`).join('') || '<p class="muted">없음</p>'}
    ${wishGroups().map((g) => `<div class="match" style="margin:12px 0 0"><b>반을 만들 수 있어요</b> ${esc(g.dong)} · ${PROGS[g.prog].short} 희망 ${g.reqs.length}명 <a class="btn p s" href="#/admin/new?ids=${g.reqs.map((r) => r.id).join(',')}">반 만들기</a></div>`).join('')}</div></div>`;
}
function aClasses() {
  return `<div class="top"><h2>반 관리</h2><a class="btn p" href="#/admin/new">+ 새 반 만들기</a></div>
   <div class="card"><table><tr><th>프로그램</th><th>반</th><th>동네</th><th>요일·시간</th><th>인원</th><th>선생님</th><th>시작</th><th>상태</th></tr>
   ${db.classes.map((c) => `<tr><td>${prog(c.prog)}</td><td><a href="#/admin/class/${c.id}">${esc(c.name)}</a></td><td>${esc(c.dong)}</td><td>${c.day} ${c.time}</td><td>${seats(c.kids.length, c.max)}${c.kids.length}/${c.max}</td><td>${esc((teacher(c.teacher) || {}).name || '-')}</td><td>${dateKo(c.start)}</td><td>${stPill(c)}</td></tr>`).join('')}</table></div>`;
}
function aClass(id) {
  const c = cls(id), n = c.kids.length, g = GROUP[Math.min(Math.max(n, 1), 4)], t = teacher(c.teacher);
  const cand = db.requests.filter((r) => r.status === 'new' && (r.cls === c.id || (r.type === 'wish' && r.prog === c.prog && fam(r.fam).dong === c.dong)));
  return `<a class="back" href="#/admin/classes">← 반 관리</a><div class="top"><h2>${prog(c.prog)} ${esc(c.name)} · ${esc(c.dong)}</h2><div style="display:flex;gap:8px">
     ${c.status === 'open' ? `<button class="btn" data-cancel="${c.id}">취소·합반</button><button class="btn p" data-confirm="${c.id}" ${n < c.min ? 'disabled title="최소 인원이 모이지 않았어요"' : ''}>확정하고 알림톡 보내기</button>` : stPill(c)}</div></div>
   <div class="grid2"><div>
    <div class="card" style="margin-bottom:16px"><h3>반 정보 ${stPill(c)}</h3><dl class="kv">
     <dt>요일·시간</dt><dd>매주 ${c.day}요일 ${c.time} (1시간)</dd>
     <dt>장소</dt><dd>${placeName(c)}${c.host ? ' · 호스트: ' + esc(fam(c.host).parent.replace(/ (엄마|아빠)$/, '')) + '네 (주소는 GP와 배정 선생님만)' : ''}</dd>
     <dt>인원</dt><dd>${seats(n, c.max)}${n}/${c.max}명 · 최소 ${c.min}명 ${n >= c.min ? '<span class="pill ok">확정 가능</span>' : `<span class="pill wait">${c.min - n}명 더</span>`}</dd>
     <dt>가격</dt><dd>반 전체 ${won(g)} / 1시간 → 아이당 <b>${won(perChild(n))}</b> · 교재 월 ${won(BOOK)} 별도</dd>
     <dt>나누기</dt><dd>선생님 ${share(n) * 10} : GP ${10 - share(n) * 10} (${won(Math.round(g * share(n)))} : ${won(Math.round(g * (1 - share(n))))})</dd>
     <dt>선생님</dt><dd>${t ? esc(t.name) + ' (' + esc(t.visa) + ')' : '-'}</dd>
     <dt>시작일</dt><dd>${dateKo(c.start)}</dd></dl></div>
    <div class="card" style="margin-bottom:16px"><h3>아이들</h3><table><tr><th>아이</th><th>나이</th><th>보호자</th><th>입금</th></tr>
     ${c.kids.map((k) => { const x = kid(k); return `<tr><td>${esc(x.name)}</td><td>${esc(x.age)}</td><td>${esc(x.fam.parent)}${x.fam.id === c.host ? ' · 호스트' : ''}</td><td>${c.status === 'confirmed' ? (x.fam.paid ? '<span class="pill ok">입금 완료</span>' : `<button class="btn s" data-paid="${x.fam.id}|${c.id}">입금 확인</button>`) : '<span class="pill grey">확정 후 안내</span>'}</td></tr>`; }).join('')}
     ${n < c.max ? `<tr><td colspan="4">${cand.length ? cand.map((r) => `<button class="btn s" data-put="${r.id}|${c.id}">+ ${esc(kid(r.kid).name)} (${esc(kid(r.kid).age)}) 넣기</button> `).join('') : '<span class="muted">빈자리 · 신청이 들어오면 여기서 넣을 수 있어요</span>'}</td></tr>` : ''}</table></div>
    <div class="card"><h3>수업 기록</h3>${c.lessons.length ? c.lessons.map((l) => `<div class="list-row"><div><b>${esc(l.date)}</b> · 출석 ${l.att.length}/${c.kids.length}<br><span class="muted">"${esc(l.note)}"</span></div></div>`).join('') : '<p class="muted" style="margin:0">아직 기록이 없어요. 선생님이 수업 후 남기면 여기에 보여요.</p>'}</div>
   </div>
   <div class="card"><h3>반 채팅 <span class="muted" style="font-weight:400;font-size:12.5px">· 보호자 ${n}명 + ${t ? esc(t.name) : '선생님'} + GP</span></h3>${chatBox(c.id, 'gp')}</div></div>`;
}
function aInbox() {
  const reqs = db.requests.filter((r) => r.status === 'new');
  return `<div class="top"><h2>신청함</h2><span class="muted">새 신청 ${reqs.length}</span></div>
   ${wishGroups().map((g) => `<div class="match"><b>반을 만들 수 있어요</b> · ${esc(g.dong)} · ${PROGS[g.prog].name} 희망 <b>${g.reqs.length}명</b> (${g.reqs.map((r) => esc(kid(r.kid).name)).join(', ')}) <a class="btn p s" href="#/admin/new?ids=${g.reqs.map((r) => r.id).join(',')}">이 ${g.reqs.length}명으로 반 만들기</a></div>`).join('')}
   <div class="card"><table><tr><th>들어온 때</th><th>종류</th><th>동네</th><th>아이</th><th>원하는 것</th><th>장소</th><th></th></tr>
   ${reqs.map((r) => { const k = kid(r.kid), c = cls(r.cls); return `<tr><td>${esc(r.at)}</td><td>${r.type === 'wish' ? '<span class="pill wait">희망</span>' : '<span class="pill blue">반 신청</span>'}</td><td>${esc(k.fam.dong)}</td><td>${esc(k.name)} · ${esc(k.age)}</td><td>${prog(r.prog)} ${c ? esc(c.name) : esc(r.when || '')}${r.size ? ' · ' + esc(r.size) : ''}</td><td>${r.place === 'video' ? '화상' : '가정 방문'}${r.host || k.fam.host ? ' · <b>호스트 가능</b>' : ''}</td><td>${c ? (c.kids.length < c.max ? `<button class="btn p s" data-put="${r.id}|${c.id}">반에 넣기</button>` : '<span class="pill grey">정원 마감</span>') : `<a class="btn s" href="#/admin/new?ids=${r.id}">새 반</a>`}</td></tr>`; }).join('') || '<tr><td colspan="7" class="muted">새 신청이 없어요</td></tr>'}</table></div>`;
}
function aNew(q) {
  const ids = (q.get('ids') || '').split(',').filter(Boolean);
  const reqs = ids.map((i) => db.requests.find((r) => r.id === i)).filter(Boolean);
  const f0 = reqs[0] ? fam(reqs[0].fam) : null;
  const dong = f0 ? f0.dong : '잠실3동', p = reqs[0] ? reqs[0].prog : 'lgr';
  const hosts = reqs.map((r) => fam(r.fam)).filter((f) => f.host || reqs.find((r) => r.fam === f.id).host);
  const ts = db.teachers.filter((t) => t.status === 'active' && t.home);
  const n = reqs.length;
  return `<div class="top"><h2>새 반 만들기 ${n ? `<span class="muted" style="font-size:14px;font-weight:400">· 희망 ${n}명에서</span>` : ''}</h2></div>
   <form id="newF" data-ids="${ids.join(',')}"><div class="grid2"><div class="card"><h3>반 정보</h3><div class="frm">
    <label>프로그램<select name="prog">${['lgr', 'pbl', 'fm', 'rd'].map((x) => `<option value="${x}" ${x === p ? 'selected' : ''}>${PROGS[x].name}</option>`).join('')}</select></label>
    <label>반 이름<input name="name" value="${esc(dong.replace(/동$/, '') + '동 ' + (p === 'fm' ? '토요 수학 친구' : '새 반'))}"></label>
    <label>동네<select name="dong">${DONGS.map((d) => `<option ${d === dong ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
    <label>요일<select name="day">${['월', '화', '수', '목', '금', '토'].map((d) => `<option ${d === (p === 'fm' ? '토' : '수') ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
    <label>시간<input name="time" value="${p === 'fm' ? '10:00' : '16:00'}"></label>
    <label>호스트 가정<select name="host"><option value="">정하지 않음</option>${hosts.map((f) => `<option value="${f.id}" selected>${esc(f.parent.replace(/ (엄마|아빠)$/, ''))}네 (희망서에서 호스트 가능)</option>`).join('')}</select></label>
    <label>최소 인원<select name="min">${[1, 2, 3, 4].map((x) => `<option ${x === 2 ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <label>최대 인원<select name="max">${[1, 2, 3, 4].map((x) => `<option ${x === 4 ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <label>시작일<input name="start" type="date" value="2027-03-06"></label>
    <label>선생님<select name="teacher">${ts.map((t) => `<option value="${t.id}" ${t.progs.includes(p) && t.dongs.includes(dong.slice(0, 2)) ? 'selected' : ''}>${esc(t.name)} (${esc(t.visa)} · ${esc(t.times)})</option>`).join('')}</select></label>
   </div><p class="muted" style="font-size:12px;margin:4px 0 0">가정 방문이 가능한 승인된 선생님만 보여요 (E-2 제외).</p></div>
   <div><div class="card" style="margin-bottom:16px"><h3>함께 들어갈 아이 ${n >= 2 ? `<span class="pill ok">${n}명</span>` : ''}</h3>
     ${reqs.map((r) => `<div class="list-row"><div>☑ ${esc(kid(r.kid).name)} · ${esc(kid(r.kid).age)} ${fam(r.fam).host || r.host ? '<span class="muted">· 호스트 가능</span>' : ''}</div><span class="muted">${esc(r.at)}</span></div>`).join('') || '<p class="muted">빈 반으로 만들고 모집 공고를 올려요.</p>'}</div>
    <div class="card"><h3>가격 (자동)</h3><table><tr><th>인원</th><th>반 전체 / 1시간</th><th>아이당</th><th>선생님 : GP</th></tr>
     ${[1, 2, 3, 4].map((x) => `<tr ${x === n ? 'style="background:#f6f3ff;font-weight:700"' : ''}><td>${x}명${x === n ? ' (지금)' : ''}</td><td>${won(GROUP[x])}</td><td>${won(GROUP[x] / x)}</td><td>${x === 1 ? '5 : 5' : '6 : 4'}</td></tr>`).join('')}</table>
     <p class="muted" style="font-size:12px;margin:8px 0 0">교재 아이당 월 ${won(BOOK)} 별도 · 주 1회, 한 달 4회</p></div>
    <button class="btn p" style="margin-top:14px;width:100%;justify-content:center" type="submit">모집 공고 올리고 학부모에게 알림 보내기</button></div></div></form>`;
}
function aTeachers() {
  const pend = db.teachers.filter((t) => t.status === 'pending'), act = db.teachers.filter((t) => t.status === 'active');
  const STEPS = [['apply', '지원서 접수'], ['docs', '서류 원본 확인'], ['interview', '면접·시범 수업'], ['record', '성범죄·아동학대 경력 조회']];
  const card = (t) => {
    const next = STEPS.find(([k]) => !t.steps[k]);
    return `<div class="card" style="margin-bottom:16px"><h3>${esc(t.name)} <span class="pill ${t.visa === 'E-2' ? 'wait' : 'blue'}">${esc(t.visa)}</span> ${t.home ? '<span class="pill ok">가정 방문 가능</span>' : '<span class="pill bad">가정 방문 불가</span>'}</h3>
     ${!t.home ? '<p style="margin:0 0 8px;font-size:13px">E-2 비자는 비자를 받은 근무처에서만 가르칠 수 있어 <b>가정 방문 수업을 배정할 수 없습니다.</b></p>' : ''}
     <dl class="kv" style="margin-bottom:10px"><dt>과목</dt><dd>${esc((t.subj || []).join(' · ') || '-')}</dd><dt>나이</dt><dd>${esc(t.ages)}</dd><dt>동네·시간</dt><dd>${esc(t.dongs)} · ${esc(t.times)}</dd><dt>경력</dt><dd>${esc(t.exp)}${t.cert ? ' · ' + esc(t.cert) : ''}</dd></dl>
     ${STEPS.map(([k, n]) => `<div class="st ${t.steps[k] ? 'done' : next && next[0] === k ? 'now' : ''}">${t.steps[k] ? '✓' : next && next[0] === k ? '●' : '○'} ${n} <span>${t.steps[k] ? esc(t.steps[k]) : next && next[0] === k ? `<button class="btn s" data-step="${t.id}|${k}">확인 완료</button>` : ''}</span></div>`).join('')}
     <div class="ticks pg" style="margin:10px 0 6px"><span class="muted" style="font-size:12px;width:100%">맡길 프로그램 (GP가 정함 · 과목에서 추천)</span>${['lgr', 'pbl', 'fm', 'rd'].map((p) => `<label><input type="checkbox" name="ap-${t.id}" value="${p}" ${suggestProgs(t).includes(p) ? 'checked' : ''}><i>${PROGS[p].name}</i></label>`).join('')}</div>
     <div class="st ${!next ? 'now' : ''}">○ 승인 <span>${!next ? `<button class="btn p s" data-approve="${t.id}">승인하고 알림톡</button>` : ''}</span></div></div>`;
  };
  return `<div class="top"><h2>선생님</h2><span class="muted">승인 대기 ${pend.length} · 활동 중 ${act.length}</span></div>
   <div class="grid2"><div>${pend.map(card).join('') || '<div class="card muted">승인 기다리는 선생님이 없어요</div>'}</div>
   <div class="card"><h3>활동 중인 선생님</h3>${act.map((t) => `<div class="list-row"><div>${esc(t.name)} · ${esc(t.visa)} ${t.home ? '' : '<span class="pill bad">방문 불가</span>'}<br>${t.progs.map(prog).join(' ')}</div><span class="muted">반 ${db.classes.filter((c) => c.teacher === t.id).length}개</span></div>`).join('')}</div></div>`;
}
function aFamilies() {
  return `<div class="top"><h2>학부모·아이</h2><span class="muted">전화번호는 GP만 봅니다 · 열람 기록 남음</span></div>
   <div class="card"><table><tr><th>보호자</th><th>동네</th><th>아이</th><th>휴대폰</th><th>호스트</th><th>반</th></tr>
   ${db.families.map((f) => `<tr><td>${esc(f.parent)}</td><td>${esc(f.dong)}</td><td>${f.kids.map((k) => esc(k.name) + ' · ' + esc(k.age)).join(', ')}</td><td>${esc(f.phone.replace(/-(\d{4})$/, '-••••'))} <span class="btn s">보기</span></td><td>${f.host ? '가능' : ''}</td><td>${db.classes.filter((c) => c.kids.some((k) => f.kids.find((x) => x.id === k))).map((c) => esc(c.name)).join(', ')}</td></tr>`).join('')}</table></div>`;
}
function aChats(sel) {
  // 문의함: every class chat in one list, the open conversation beside it (like a messenger)
  const list = db.classes.filter((c) => c.status !== 'cancel').sort((x, y) => (db.chats[y.id] || []).length - (db.chats[x.id] || []).length);
  const cid = sel || (list[0] || {}).id;
  const c = cid && cls(cid), t = c && teacher(c.teacher);
  return `<div class="top"><h2>문의함 · 반 채팅</h2><span class="muted">반마다 채팅방 하나 · 학부모 + 선생님 + GP · 모두 저장돼요</span></div>
   <div class="grid2" style="grid-template-columns:280px 1fr">
    <div class="card" style="padding:8px">${list.map((x) => { const m = (db.chats[x.id] || []).slice(-1)[0]; return `<a class="crow ${x.id === cid ? 'on' : ''}" href="#/admin/chat/${x.id}">${prog(x.prog)} <b>${esc(x.name)}</b> <span class="muted" style="display:inline;font-size:12px">${esc(x.dong)}</span><span>${m ? esc(m.text) : '아직 메시지가 없어요'}</span></a>`; }).join('')}</div>
    <div class="card">${c ? `<h3 style="display:flex;gap:6px;align-items:center">${prog(c.prog)} ${esc(c.name)} · ${esc(c.dong)} <a class="muted" style="font-size:12.5px;font-weight:400;margin-left:auto" href="#/admin/class/${c.id}">반 상세 보기 ›</a></h3>
      <p class="muted" style="margin:-4px 0 10px;font-size:12.5px">보호자 ${c.kids.length}명 + ${t ? esc(t.name) + ' 선생님' : '선생님'} + GP</p>${chatBox(c.id, 'gp')}` : '<p class="muted">채팅이 없어요</p>'}</div>
   </div>`;
}
function aMoney() {
  const conf = db.classes.filter((c) => c.status === 'confirmed');
  let tot = 0, tt = 0, gp = 0, books = 0, kids = 0;
  const rows = conf.map((c) => { const n = Math.min(c.kids.length, 4), m = GROUP[n] * 4, ts = Math.round(m * share(n)); tot += m; tt += ts; gp += m - ts; books += n * BOOK; kids += n;
    return `<tr><td>${prog(c.prog)} ${esc(c.name)}</td><td>${esc(teacher(c.teacher).name)}</td><td>${n}명</td><td>${m.toLocaleString()}</td><td>${n === 1 ? '5 : 5' : '6 : 4'}</td><td>${ts.toLocaleString()}</td><td>${(m - ts).toLocaleString()}</td><td>${(n * BOOK).toLocaleString()}</td></tr>`; }).join('');
  return `<div class="top"><h2>정산 · 2027년 3월 (확정된 반)</h2><span class="btn">선생님별 내려받기</span></div>
   <div class="stats" style="grid-template-columns:repeat(4,1fr)"><div class="stat"><b>${tot.toLocaleString()}</b><span>수업료 합계 (원)</span></div><div class="stat"><b>${books.toLocaleString()}</b><span>교재비 (원) · ${kids}명</span></div><div class="stat"><b>${tt.toLocaleString()}</b><span>선생님 몫 (원)</span></div><div class="stat hot"><b>${gp.toLocaleString()}</b><span>GP 몫 (원) + 교재</span></div></div>
   <div class="card"><table><tr><th>반</th><th>선생님</th><th>인원</th><th>4회 수업료</th><th>나누기</th><th>선생님</th><th>GP</th><th>교재</th></tr>${rows || '<tr><td colspan="8" class="muted">확정된 반이 없어요</td></tr>'}</table>
   <p class="muted" style="font-size:12px;margin:10px 0 0">반을 확정하면 여기에 바로 더해집니다 · 나누기 비율은 회의 안 (확정 전)</p></div>`;
}

// ---------- actions ----------
function readParentForm(fd) {
  if (!fd.get('parent') || !fd.get('phone') || !fd.get('kid')) return '보호자 이름, 휴대폰, 아이 이름을 적어 주세요.';
  if (!fd.get('a1') || !fd.get('a2')) return '필수 동의 두 가지에 체크해 주세요.';
  let f = fam(db.me.parent);
  if (!f) { f = { id: nid('f'), parent: fd.get('parent'), phone: fd.get('phone'), dong: db.me.dong, host: !!fd.get('host'), kids: [{ id: '', name: fd.get('kid'), age: fd.get('age') }] }; f.kids[0].id = f.id + 'k'; db.families.push(f); db.me.parent = f.id; }
  else { f.parent = fd.get('parent'); f.kids[0].name = fd.get('kid'); f.kids[0].age = fd.get('age'); f.host = !!fd.get('host'); }
  return f;
}
function addKid(reqId, cid) {
  const r = db.requests.find((x) => x.id === reqId), c = cls(cid);
  if (!r || !c || c.kids.length >= c.max) return;
  if (!c.kids.includes(r.kid)) c.kids.push(r.kid);
  r.status = 'done';
  const k = kid(r.kid), left = Math.max(c.min - c.kids.length, 0);
  notify(k.fam.parent, '반 배정', `[GP FRIENDS] ${k.name}가 ${c.name}에 들어갔어요.\n지금 ${c.kids.length}/${c.max}명입니다.${left ? `\n${left}명이 더 모이면 수업이 확정됩니다.` : '\n최소 인원이 모였어요. GP가 곧 확정 안내를 드릴게요.'}`);
  (db.chats[cid] = db.chats[cid] || []).push({ by: 'gp', text: `${k.name}가 반에 들어왔어요. 지금 ${c.kids.length}/${c.max}명입니다.` });
  save();
}
function bind(parts) {
  document.querySelectorAll('[data-sso]').forEach((b) => (b.onclick = () => { db.me.sso = true; save(); render(); }));
  document.querySelectorAll('[data-dong]').forEach((b) => (b.onclick = () => { db.me.dong = b.dataset.dong; save(); location.hash = '#/p'; render(); }));
  document.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { location.hash = b.dataset.go; }));
  const ch = $('#chat'); if (ch) ch.scrollTop = ch.scrollHeight;
  const chatF = $('#chatF');
  if (chatF) chatF.onsubmit = (e) => { e.preventDefault(); const t = chatF.t.value.trim(); if (!t) return; (db.chats[chatF.dataset.cid] = db.chats[chatF.dataset.cid] || []).push({ by: chatF.dataset.me, text: t }); save(); render(); };
  const applyF = $('#applyF');
  if (applyF) applyF.onsubmit = (e) => {
    e.preventDefault(); const fd = new FormData(applyF), f = readParentForm(fd);
    if (typeof f === 'string') { $('#err').textContent = f; return; }
    const c = cls(parts[2]);
    db.requests.unshift({ id: nid('r'), type: 'class', fam: f.id, kid: f.kids[0].id, prog: c.prog, cls: c.id, at: '방금', status: 'new', host: !!fd.get('host') });
    notify(f.parent, '신청 접수', `[GP FRIENDS] ${f.parent}님, ${f.kids[0].name} 신청이 접수되었습니다.\n반: ${c.name} (${c.dong}, ${c.day} ${c.time})\n지금 ${c.kids.length}/${c.max}명이며, GP가 확인하고 알려드릴게요.`);
    location.hash = '#/p/mine';
  };
  const wishF = $('#wishF');
  if (wishF) wishF.onsubmit = (e) => {
    e.preventDefault(); const fd = new FormData(wishF), f = readParentForm(fd);
    if (typeof f === 'string') { $('#err').textContent = f; return; }
    db.requests.unshift({ id: nid('r'), type: 'wish', fam: f.id, kid: f.kids[0].id, prog: fd.get('prog'), when: fd.get('when') || '상관없음', size: fd.get('size'), host: !!fd.get('host'), at: '방금', status: 'new', place: fd.get('prog') === 'gppis' ? 'video' : 'home' });
    notify(f.parent, '희망 접수', `[GP FRIENDS] ${f.parent}님, ${PROGS[fd.get('prog')].name} 희망 수업이 등록되었습니다.\n같은 동네 친구가 모이면 GP가 새 반을 열고 알려드릴게요.`);
    location.hash = '#/p/mine';
  };
  document.querySelectorAll('[data-tpc]').forEach((b) => (b.onclick = (e) => { e.preventDefault(); db.me.tpc = b.dataset.tpc === '1'; save(); render(); window.scrollTo(0, 0); }));
  document.querySelectorAll('[data-depart]').forEach((b) => (b.onclick = () => {
    const c = cls(b.dataset.depart); c.departed = now();
    const t = teacher(c.teacher);
    c.kids.forEach((k) => notify(kid(k).fam.parent, '선생님 출발', `[GP FRIENDS] ${t.name} 선생님이 출발했어요.\n약 20분 뒤 도착 예정입니다.`));
    save(); render();
  }));
  const endF = $('#endF');
  if (endF) endF.onsubmit = (e) => {
    e.preventDefault(); const fd = new FormData(endF), c = cls(endF.dataset.cid);
    c.lessons.push({ date: '오늘', att: fd.getAll('att'), note: fd.get('note'), today: true });
    c.kids.forEach((k) => notify(kid(k).fam.parent, '수업 끝', `[GP FRIENDS] 오늘 ${c.name} 수업이 끝났어요.\n${fd.getAll('att').includes(k) ? '출석했어요.' : '오늘은 결석이었어요.'}\n선생님 한마디: "${fd.get('note')}"`));
    save(); location.hash = '#/t';
  };
  const tF = $('#tF');
  if (tF) {
    const vs = $('#visaSel'); const upd = () => { $('#e2').textContent = vs.value === 'E-2' ? 'E-2 비자는 근무처 외 수업이 안 돼서 가정 방문 수업은 맡을 수 없어요.' : ''; }; vs.onchange = upd;
    tF.onsubmit = (e) => {
      e.preventDefault(); const fd = new FormData(tF);
      if (!fd.get('name') || !fd.get('phone')) { $('#err').textContent = '이름과 휴대폰을 적어 주세요.'; return; }
      if (!fd.getAll('subj').length || !fd.getAll('age').length) { $('#err').textContent = '가르칠 수 있는 과목과 나이를 하나 이상 골라 주세요.'; return; }
      if (!fd.get('a1') || !fd.get('a2')) { $('#err').textContent = '필수 동의 두 가지에 체크해 주세요.'; return; }
      const id = nid('t');
      db.teachers.push({ id, name: fd.get('name'), visa: fd.get('visa'), home: fd.get('visa') !== 'E-2', subj: fd.getAll('subj'), progs: [], ages: fd.getAll('age').join(', '), dongs: fd.get('dongs') || '송파구', times: fd.get('times') || '협의', exp: fd.get('exp') || '-', status: 'pending', steps: { apply: '방금' } });
      notify(fd.get('name') + ' 선생님', '지원 접수', `[GP FRIENDS] ${fd.get('name')} 선생님, 지원서가 접수되었습니다.\n면접 일정은 GP가 연락드릴게요.`);
      $('#app').innerHTML = phone('지원 완료', `<div class="lesson" style="text-align:center;padding:30px 14px"><div style="font-size:40px">✉️</div><b>지원서가 접수되었어요</b><p class="muted" style="font-size:13px">GP가 서류 확인 후 면접 일정을 알려드려요.<br>관리자 → 선생님 메뉴에서 이 지원서를 볼 수 있어요.</p><a class="btn p" href="#/admin/teachers">관리자 화면에서 보기</a></div>`, null, '#/');
      kpanel();
    };
  }
  const loginF = $('#loginF');
  if (loginF) loginF.onsubmit = (e) => { e.preventDefault(); db.me.adminStep = 1; save(); render(); };
  const codeF = $('#codeF');
  if (codeF) codeF.onsubmit = (e) => { e.preventDefault(); if (codeF.code.value.length !== 6) { $('#err').textContent = '6자리 코드를 입력해 주세요.'; return; } db.me.admin = true; db.me.adminStep = 0; save(); render(); };
  document.querySelectorAll('[data-logout]').forEach((a) => (a.onclick = () => { db.me.admin = false; db.me.adminStep = 0; save(); }));
  document.querySelectorAll('[data-put]').forEach((b) => (b.onclick = () => { const [r, c] = b.dataset.put.split('|'); addKid(r, c); render(); }));
  document.querySelectorAll('[data-confirm]').forEach((b) => (b.onclick = () => {
    const c = cls(b.dataset.confirm); c.status = 'confirmed';
    const t = teacher(c.teacher), n = c.kids.length;
    c.kids.forEach((k) => { const x = kid(k); notify(x.fam.parent, '수업 확정', `[GP FRIENDS] ${c.name} 수업이 확정되었습니다!\n첫 수업: ${dateKo(c.start)} (${c.day}) ${c.time}\n선생님: ${t.name}\n수업료 ${won(perChild(n) * 4)} (4회) + 교재 ${won(BOOK)}을 2월 20일까지 보내주세요.\nGP FRIENDS 계좌: ○○은행 000-0000-0000`); });
    notify(t.name + ' 선생님', '반 배정', `[GP FRIENDS] ${c.name} (${c.dong}, 매주 ${c.day} ${c.time}) 수업이 확정되었습니다.\n아이 ${n}명 · 첫 수업 ${dateKo(c.start)}`);
    (db.chats[c.id] = db.chats[c.id] || []).push({ by: 'gp', text: `🎉 ${c.name}이 확정되었어요! 첫 수업은 ${dateKo(c.start)} ${c.time}입니다.` });
    save(); render();
  }));
  document.querySelectorAll('[data-cancel]').forEach((b) => (b.onclick = () => {
    if (!confirm('이 반을 취소할까요? (시안)')) return;
    const c = cls(b.dataset.cancel); c.status = 'cancel';
    c.kids.forEach((k) => notify(kid(k).fam.parent, '취소', `[GP FRIENDS] ${c.name}은 최소 인원이 모이지 않아 열리지 않게 되었어요.\n비슷한 반을 GP가 안내해 드릴게요.`));
    save(); render();
  }));
  document.querySelectorAll('[data-paid]').forEach((b) => (b.onclick = () => {
    const [fid, cid] = b.dataset.paid.split('|'); const f = fam(fid); f.paid = true;
    notify(f.parent, '입금 확인', `[GP FRIENDS] ${f.kids[0].name} 수업료 입금이 확인되었습니다.\n교재는 2월 넷째 주에 보내드려요.`);
    save(); render();
  }));
  document.querySelectorAll('[data-step]').forEach((b) => (b.onclick = () => { const [id, k] = b.dataset.step.split('|'); teacher(id).steps[k] = '오늘 · 확인: GP 본사'; save(); render(); }));
  document.querySelectorAll('[data-approve]').forEach((b) => (b.onclick = () => {
    const t = teacher(b.dataset.approve); t.status = 'active';
    const picked = [...document.querySelectorAll(`input[name="ap-${t.id}"]:checked`)].map((x) => x.value);
    t.progs = picked.length ? picked : suggestProgs(t);
    notify(t.name + ' 선생님', '승인', `[GP FRIENDS] ${t.name} 선생님, GP FRIENDS 선생님으로 등록되었습니다.\n로그인하면 수업 배정을 볼 수 있어요.`);
    save(); render();
  }));
  const newF = $('#newF');
  if (newF) newF.onsubmit = (e) => {
    e.preventDefault(); const fd = new FormData(newF);
    const ids = newF.dataset.ids.split(',').filter(Boolean);
    const reqs = ids.map((i) => db.requests.find((r) => r.id === i)).filter(Boolean);
    const c = { id: nid('c'), prog: fd.get('prog'), name: fd.get('name'), dong: fd.get('dong'), day: fd.get('day'), time: fd.get('time'), place: 'home', host: fd.get('host') || null,
      min: +fd.get('min'), max: Math.max(+fd.get('max'), reqs.length), start: fd.get('start') || '2027-03-06', teacher: fd.get('teacher'), status: 'open', kids: reqs.map((r) => r.kid), lessons: [], departed: null };
    db.classes.push(c);
    reqs.forEach((r) => { r.status = 'done'; const k = kid(r.kid); notify(k.fam.parent, '새 반', `[GP FRIENDS] ${k.name}가 희망한 ${PROGS[c.prog].name} 반이 열렸어요!\n반: ${c.name} (${c.dong}, 매주 ${c.day} ${c.time})\n지금 ${c.kids.length}/${c.max}명 · 아이당 ${won(perChild(c.kids.length))} / 1시간`); });
    db.chats[c.id] = [{ by: 'gp', text: `${c.name}이 열렸어요! 지금 ${c.kids.length}명이 함께해요.` }];
    save(); location.hash = '#/admin/class/' + c.id;
  };
}

render();
})();
