// GP FRIENDS mock site. Everything is made up and saved only in this browser (localStorage).
(function () {
'use strict';

const KEY = 'gpf-demo-v2';
// 14 Dec: English. Inside the platform the frame gets ?lang=en|ko from the platform switch; on its own the demo bar has a switch.
const LANG = (() => { const q = new URLSearchParams(location.search).get('lang'); try { if (q) localStorage.setItem('gpf-lang', q); return (q || localStorage.getItem('gpf-lang')) === 'en' ? 'en' : 'ko'; } catch (e) { return q === 'en' ? 'en' : 'ko'; } })();
const L = (ko, en) => (LANG === 'en' ? en : ko);
document.documentElement.lang = LANG;
// sample data words (places, class names, profiles, notices) shown in English
const EN_DATA = {
  잠실본동: 'Jamsil-bon-dong', 잠실2동: 'Jamsil 2-dong', 잠실3동: 'Jamsil 3-dong', 잠실4동: 'Jamsil 4-dong', 잠실6동: 'Jamsil 6-dong', 잠실7동: 'Jamsil 7-dong', 신천동: 'Sincheon-dong',
  풍납1동: 'Pungnap 1-dong', 풍납2동: 'Pungnap 2-dong', 송파1동: 'Songpa 1-dong', 송파2동: 'Songpa 2-dong', 석촌동: 'Seokchon-dong', 삼전동: 'Samjeon-dong', 방이1동: 'Bangi 1-dong',
  방이2동: 'Bangi 2-dong', 오륜동: 'Oryun-dong', 오금동: 'Ogeum-dong', 가락본동: 'Garak-bon-dong', 가락1동: 'Garak 1-dong', 가락2동: 'Garak 2-dong', 문정1동: 'Munjeong 1-dong',
  문정2동: 'Munjeong 2-dong', 장지동: 'Jangji-dong', 위례동: 'Wirye-dong', 거여1동: 'Geoyeo 1-dong', 거여2동: 'Geoyeo 2-dong', 마천1동: 'Macheon 1-dong', 마천2동: 'Macheon 2-dong',
  '5세': 'age 5', '6세': 'age 6', '7세': 'age 7', 초1: 'Grade 1', 초2: 'Grade 2', 초3: 'Grade 3',
  '루비 A반': 'Ruby A', '루비 B반': 'Ruby B', '꼭짓점 반': 'Vertices class', '공원 레인저': 'Park Rangers',
  영어: 'English', 수학: 'Math', '독서(한국어)': 'Reading (Korean)', '유치원 (5–7세)': 'Kindergarten (age 5–7)', '초등 1–3학년': 'Grades 1–3',
  '5세–초2': 'Age 5 – Grade 2', '6세–초3': 'Age 6 – Grade 3', '5세–초3': 'Age 5 – Grade 3', '유치원 (5–7세), 초등 1–3학년': 'Kindergarten (age 5–7), Grades 1–3',
  '잠실2·3동, 신천동': 'Jamsil 2·3-dong, Sincheon-dong', '방이·오금·위례': 'Bangi, Ogeum, Wirye', '오금동, 가락동': 'Ogeum-dong, Garak-dong', '잠실3동, 신천동': 'Jamsil 3-dong, Sincheon-dong', 잠실: 'Jamsil', 송파구: 'Songpa-gu',
  '평일 15–19시': 'Weekdays 3–7 pm', '화·목 오후, 토 오전': 'Tue & Thu afternoons, Sat mornings', '평일 오후, 토 오전': 'Weekday afternoons, Sat mornings', '평일 15–19시, 토 오전': 'Weekdays 3–7 pm, Sat mornings', '평일 저녁': 'Weekday evenings', 협의: 'to be agreed',
  '영어유치원 4년': '4 years at an English kindergarten', '초등 방과후 3년': '3 years in after-school classes', '유치원 교사 6년': '6 years as a kindergarten teacher', '영어유치원 3년, 방과후 2년': '3 years at an English kindergarten, 2 years after-school', '어학원 2년': '2 years at a language academy',
  대한민국: 'Korean citizen', 상관없음: 'Any',
  '3월 첫 수업 준비 안내': 'Getting ready for the first lessons in March',
  '첫 수업 10분 전에 도착해 주세요. 가정 방문 수업은 현관에서 보호자에게 인사한 뒤 시작하고, 수업 중에는 보호자 한 명이 집에 있어야 해요. 수업이 끝나면 꼭 [수업 끝 · 출석 남기기]를 눌러 주세요.': 'Please arrive 10 minutes before the first lesson. For home lessons, greet the parent at the door before you start; one parent must stay at home during the lesson. When the lesson ends, always press [Lesson finished · take attendance].',
  '3·1절 휴무 안내': 'No lessons on 1 March (holiday)', '3월 1일(월)은 휴무예요. 이 날 수업은 없고, 4회 수업은 그 다음 주로 이어져요.': '1 March (Mon) is a public holiday. There are no lessons that day; the four lessons continue the following week.',
  '교재 발송 안내': 'Books are on their way', '확정된 반의 교재는 2월 넷째 주에 택배로 보내드려요. 받지 못하셨다면 GP 채팅으로 알려 주세요.': 'Books for confirmed classes are sent by courier in the fourth week of February. If yours has not arrived, tell us in GP Chat.',
  '정산일 안내': 'When you are paid', '수업료 정산은 매달 10일에 전달 수업분을 보내드려요. 명세서는 [내 정보·수입]에서 내려받을 수 있어요.': 'Lesson pay for the previous month is sent on the 10th of each month. Download your statement under [My info & pay].',
  '안녕하세요, GP FRIENDS예요. 궁금한 점은 여기로 보내 주세요. 평일 10–18시에 답해 드려요.': 'Hello, this is GP FRIENDS. Send us any questions here. We answer on weekdays, 10 am – 6 pm.',
  '첫 수업 전에 교재를 받을 수 있나요?': 'Can we get the books before the first lesson?', '네, 2월 넷째 주에 택배로 보내드려요.': 'Yes, we send them by courier in the fourth week of February.',
  '루비 B반은 언제 확정되나요? 4시 수업이면 좋겠어요.': 'When will Ruby B be confirmed? A 4 pm lesson would be great.', '오늘 10분 늦어요 (꼭짓점 반)': 'Running 10 minutes late today (Vertices class)',
};
const NAME_EN = { 지우: 'Jiwoo', 하준: 'Hajun', 민서: 'Minseo', 서준: 'Seojun', 하윤: 'Hayun', 지아: 'Jia', 유나: 'Yuna', 도윤: 'Doyun', 시우: 'Siwoo', 아린: 'Arin', 민준: 'Minjun', 준서: 'Junseo', 하린: 'Harin', 은우: 'Eunwoo',
  서윤: 'Seoyun', 지호: 'Jiho', 도현: 'Dohyun', 수아: 'Sua', 예준: 'Yejun', 시아: 'Sia', 채아: 'Chaea', 건우: 'Gunwoo', 나윤: 'Nayun', 이안: 'Ian', 다온: 'Daon', 로하: 'Roha', 유준: 'Yujun', 소이: 'Soi', 지안: 'Jian', 태윤: 'Taeyun', 하은: 'Haeun', 선율: 'Seonyul', 라온: 'Raon', 주아: 'Jua', 윤우: 'Yunwoo', 아윤: 'Ayun', 준우: 'Junwoo', 시온: 'Sion', 다인: 'Dain', 이현: 'Ihyun', 예나: 'Yena', 우진: 'Woojin', 김하늘: 'Haneul Kim' };
// a child's or parent's name in English (sample names only; real families would give their own English spelling)
const nm = (v) => (LANG === 'en' && v ? String(v).replace(/^(\S+?)(네)?( 엄마| 아빠)?$/, (m, a, home, b) => (NAME_EN[a] || a) + (b === ' 엄마' ? '’s mom' : b === ' 아빠' ? '’s dad' : '')) : v);
const tx = (v) => (LANG === 'en' && v != null && EN_DATA[v] ? EN_DATA[v] : v);
const DAY_EN = { 월: 'Mon', 화: 'Tue', 수: 'Wed', 목: 'Thu', 금: 'Fri', 토: 'Sat', 일: 'Sun' };
const dy = (d) => L(d, DAY_EN[d] || d);
const MON_EN = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const atx = (at) => (LANG === 'en' ? String(at || '').replace(/^오늘 ?/, 'Today ').replace(/^어제/, 'Yesterday').replace(/^방금/, 'Just now').replace(/(\d+)월 (\d+)일/, (m, a, b) => b + ' ' + MON_EN[+a]).replace('오전 ', '').replace('오후 ', '').trim() : at);
const PROGS = {
  lgr: { name: "Let's Go Readers", short: 'Readers', cls: 'lgr' },
  pbl: { name: 'Start PBL', short: 'Start PBL', cls: 'pbl' },
  fm: { name: 'Fresh Math', short: 'Fresh Math', cls: 'fm' },
  rd: { name: L('독서', 'Reading'), short: L('독서', 'Reading'), cls: 'rd' },
  gppis: { name: L('GPPIS 화상', 'GPPIS video'), short: 'GPPIS', cls: 'rd' },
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

// 공지사항: only GP writes them; teachers and/or parents read them (no comments)
const BOARD0 = () => [
  { id: 'b1', to: 'teachers', pin: true, at: '2월 24일', title: '3월 첫 수업 준비 안내', body: '첫 수업 10분 전에 도착해 주세요. 가정 방문 수업은 현관에서 보호자에게 인사한 뒤 시작하고, 수업 중에는 보호자 한 명이 집에 있어야 해요. 수업이 끝나면 꼭 [수업 끝 · 출석 남기기]를 눌러 주세요.' },
  { id: 'b2', to: 'all', pin: false, at: '2월 20일', title: '3·1절 휴무 안내', body: '3월 1일(월)은 휴무예요. 이 날 수업은 없고, 4회 수업은 그 다음 주로 이어져요.' },
  { id: 'b3', to: 'parents', pin: false, at: '2월 18일', title: '교재 발송 안내', body: '확정된 반의 교재는 2월 넷째 주에 택배로 보내드려요. 받지 못하셨다면 GP 채팅으로 알려 주세요.' },
  { id: 'b4', to: 'teachers', pin: false, at: '2월 10일', title: '정산일 안내', body: '수업료 정산은 매달 10일에 전달 수업분을 보내드려요. 명세서는 [내 정보·수입]에서 내려받을 수 있어요.' },
];
// 9 Dec 2026 (boss): no chat between teachers and parents. Each family has one chat with GP (or the 지사 for its area).
// Quick buttons (결석 / 늦어요) also reach the teacher's lesson card, without the teacher seeing the parent's number.
const GPCHAT0 = () => ({
  f1: [
    { by: 'gp', text: '안녕하세요, GP FRIENDS예요. 궁금한 점은 여기로 보내 주세요. 평일 10–18시에 답해 드려요.', at: '2월 20일' },
    { by: 'f1', text: '첫 수업 전에 교재를 받을 수 있나요?', at: '2월 21일' },
    { by: 'gp', text: '네, 2월 넷째 주에 택배로 보내드려요.', at: '2월 21일' },
  ],
  f12: [{ by: 'f12', text: '루비 B반은 언제 확정되나요? 4시 수업이면 좋겠어요.', at: '어제' }],
  f13: [{ by: 'f13', kind: 'late', cls: 'c4', kid: 'f13k', text: '오늘 10분 늦어요 (꼭짓점 반)', at: '오늘 16:20' }],
});
const QUICK = [['absent', L('오늘 결석해요', 'Absent today')], ['late', L('10분 늦어요', 'Running 10 min late')], ['book', L('교재가 안 왔어요', 'Books have not arrived')], ['time', L('수업 시간 문의', 'Question about lesson time')]];
const BOARD_TO = { all: '모두', teachers: '선생님', parents: '학부모' };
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
    board: BOARD0(),
    gpchat: GPCHAT0(),
    me: { parent: 'f1', dong: '잠실3동', teacher: 't1', admin: false, adminStep: 0 },
    seq: 100,
  };
}

let db;
try { db = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { db = seed(); }
if (!db.board) db.board = BOARD0();
db.me.seen = db.me.seen || { t: [], p: [] };
if (!db.gpchat) db.gpchat = GPCHAT0();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage off: keep in memory */ } };
const nid = (p) => p + (++db.seq);
if (db.bigDone !== 2) { db.families = db.families.filter((f) => !f.gen).concat(bigFamilies(236)); db.bigDone = 2; save(); }

// 11 Dec: extra sample families (not in the sample classes) so 학부모·아이 shows how a long list is organised.
// v = { state: active | unpaid | forming | waiting | paused, prog, cls }
function bigFamilies(n) {
  let x = 20261211; const r = (k) => { x = (x * 1103515245 + 12345) % 2147483648; return Math.floor(x / 65536) % k; };
  const NAMES = ['서윤', '지호', '하린', '도현', '수아', '예준', '시아', '은우', '채아', '건우', '나윤', '이안', '다온', '로하', '유준', '소이', '지안', '태윤', '하은', '선율', '라온', '주아', '윤우', '아윤', '준우', '시온', '다인', '이현', '예나', '우진'];
  const ST = ['active', 'active', 'active', 'active', 'unpaid', 'forming', 'waiting', 'waiting', 'paused'];
  const PG = ['lgr', 'lgr', 'fm', 'pbl', 'rd'], CLS = { lgr: ['루비 C반', '루비 D반', '사파이어 A반', '사파이어 B반'], fm: ['꼭짓점 B반', '원과 구 반', '숫자 숲 반'], pbl: ['공원 레인저 B', '바다 탐험대'], rd: ['그림책 반', '한글 책 반'] };
  const busy = ['잠실3동', '잠실2동', '오금동', '위례동', '방이2동', '문정1동', '가락2동', '신천동'];
  return Array.from({ length: n }, (_, i) => {
    const kid = NAMES[r(NAMES.length)], dong = r(10) < 7 ? busy[r(busy.length)] : DONGS[r(DONGS.length)], prog = PG[r(PG.length)], state = ST[r(ST.length)];
    const id = 'g' + (i + 1);
    return { id, gen: true, parent: kid + (r(4) ? ' 엄마' : ' 아빠'), phone: '010-' + (2000 + r(7999)) + '-' + (1000 + r(8999)), dong, host: r(6) === 0,
      kids: [{ id: id + 'k', name: kid, age: AGES[r(AGES.length)] }], v: { state, prog, cls: state === 'waiting' || state === 'paused' ? '' : CLS[prog][r(CLS[prog].length)] }, joined: `${1 + r(2)}월 ${1 + r(28)}일` };
  });
}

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
  if (as === 'admin' && EMB.get('branch')) document.documentElement.classList.add('embed-branch');
  if (as === 'teacher' && EMB.get('pc')) db.me.tpc = EMB.get('pc') === '1';
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage off */ }
}

const AREA = (EMB.get('area') || '').split(',').filter(Boolean);
const IN_AREA = !AREA.length || AREA.some((a) => '서울특별시 송파구' === a || '서울특별시 송파구'.startsWith(a + ' '));   // sample data: every class and family is in 송파구
const CAN_APPROVE = EMB.get('approve') !== '0';

// ---------- helpers ----------
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const won = (n) => L(n.toLocaleString('ko-KR') + '원', '₩' + n.toLocaleString('en-US'));
const fam = (id) => db.families.find((f) => f.id === id);
const kid = (kidId) => { for (const f of db.families) { const k = f.kids.find((x) => x.id === kidId); if (k) return Object.assign({ fam: f }, k); } return null; };
const teacher = (id) => db.teachers.find((t) => t.id === id);
const cls = (id) => db.classes.find((c) => c.id === id);
const prog = (p) => `<span class="prog ${PROGS[p].cls}">${PROGS[p].short}</span>`;
const PROG_URL = { pbl: 'https://gp-eis.github.io/gpfis-kids/pbl/', lgr: 'https://gp-eis.github.io/gpfis-kids/lgr/', fm: 'https://gp-eis.github.io/gpfis-kids/fm/', rd: 'https://gp-eis.github.io/gb-magic-library/' };
const lessonNo = (c) => c.lessons.length + (c.lessons.length && c.lessons[c.lessons.length - 1].today ? 0 : 1);
const matLink = (c, small) => (PROG_URL[c.prog] ? `<a class="${small ? 'matl s' : 'btn matl'}" href="${PROG_URL[c.prog]}" target="_blank" rel="noopener" title="${L('새 탭에서 열려요', 'Opens in a new tab')}">📘 ${L('수업 자료', 'Open program')}${small ? '' : ' · ' + L(`${lessonNo(c)}회차`, `Lesson ${lessonNo(c)}`)} ↗</a>` : '');
const seats = (n, max) => '<span class="seats">' + Array.from({ length: max }, (_, i) => `<i class="${i < n ? '' : 'e'}"></i>`).join('') + '</span>';
const perChild = (n) => (n ? GROUP[Math.min(n, 4)] / Math.min(n, 4) : GROUP[1]);
const share = (n) => (n <= 1 ? 0.5 : 0.6);
const STATUS = { open: [L('모집 중', 'Recruiting'), 'wait'], confirmed: [L('확정', 'Confirmed'), 'ok'], cancel: [L('취소', 'Cancelled'), 'bad'] };
const stPill = (c) => `<span class="pill ${STATUS[c.status][1]}">${STATUS[c.status][0]}</span>`;
const placeName = (c) => (c.place === 'video' ? L('화상 (GPPIS)', 'Video call (GPPIS)') : L('가정 방문', 'Home visit'));
const now = () => { const d = new Date(); return (d.getHours() < 12 ? '오전 ' : '오후 ') + ((d.getHours() + 11) % 12 + 1) + ':' + String(d.getMinutes()).padStart(2, '0'); };
const dateKo = (s) => { const [y, m, d] = s.split('-').map(Number); return L(`${m}월 ${d}일`, `${d} ${MON_EN[m]}`); };

function notify(to, title, text) {
  db.notices.unshift({ to, title, text, at: now(), fresh: true });
  save();
}

// ---------- 공지사항 ----------
const boardFor = (who) => db.board.filter((b) => b.to === 'all' || b.to === (who === 't' ? 'teachers' : 'parents')).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0));
const boardNew = (who) => boardFor(who).filter((b) => !db.me.seen[who].includes(b.id)).length;
function boardList(who) {
  const list = boardFor(who);
  const html = list.map((b) => `<details class="bd ${db.me.seen[who].includes(b.id) ? '' : 'new'}" ${b.pin ? 'open' : ''}><summary>${b.pin ? `<span class="pill blue">${L('필독', 'Must read')}</span> ` : ''}<b>${esc(tx(b.title))}</b><span class="muted">${esc(atx(b.at))} · ${L('GP 본사', 'GP office')}</span></summary><p>${esc(tx(b.body))}</p></details>`).join('') || `<p class="muted">${L('공지가 없어요', 'No notices')}</p>`;
  // opening the list counts as read
  const ids = list.map((b) => b.id).filter((id) => !db.me.seen[who].includes(id));
  if (ids.length) { db.me.seen[who].push(...ids); save(); }
  return html;
}
const badge = (n) => (n ? ` <b>${n}</b>` : '');

// ---------- demo bar + alimtalk panel ----------
function demobar(route) {
  const on = (p) => (route.startsWith(p) ? 'on' : '');
  $('#demobar').innerHTML = `<b>${L('시안 사이트', 'Sample site')}</b> ${L('보기', 'View')}:
    <a class="${route === '/' ? 'on' : ''}" href="#/">${L('첫 화면', 'Home')}</a>
    <a class="${on('/p') && db.me.parent ? 'on' : ''}" href="#/p" data-as="f1">${L('학부모 (지우 엄마)', 'Parent (Jiwoo’s mom)')}</a>
    <a class="${on('/p') && !db.me.parent ? 'on' : ''}" href="#/p" data-as="new">${L('새 학부모', 'New parent')}</a>
    <a class="${on('/t') && !route.startsWith('/t/apply') ? 'on' : ''}" href="#/t">${L('선생님 (Emily)', 'Teacher (Emily)')}</a>
    <a class="${on('/t/apply') ? 'on' : ''}" href="#/t/apply">${L('새 선생님 지원', 'Teacher application')}</a>
    <a class="${on('/admin') ? 'on' : ''}" href="#/admin">${L('관리자 (GP 본사)', 'Admin (GP office)')}</a>
    <span class="sp"></span><span>${L('이름·숫자는 모두 예시 · 이 브라우저에만 저장', 'All names and numbers are examples · saved in this browser only')}</span>
    <span class="langsw"><button data-glang="ko" class="${LANG === 'ko' ? 'on' : ''}">한국어</button><button data-glang="en" class="${LANG === 'en' ? 'on' : ''}">English</button></span>
    <button id="reset">${L('처음부터 다시', 'Start over')}</button>`;
  $('#demobar').querySelectorAll('[data-glang]').forEach((b) => (b.onclick = () => { const u = new URL(location.href); u.searchParams.set('lang', b.dataset.glang); location.href = u.toString(); }));
  $('#demobar').querySelectorAll('[data-as]').forEach((a) => a.addEventListener('click', () => {
    if (a.dataset.as === 'new') { db.me.parent = null; db.me.dong = null; db.me.sso = false; }
    else { db.me.parent = 'f1'; db.me.dong = '잠실3동'; }
    save();
  }));
  $('#reset').onclick = () => { if (confirm(L('예시 데이터를 처음 상태로 되돌릴까요?', 'Reset the sample data?'))) { db = seed(); db.families.push(...bigFamilies(236)); db.bigDone = 2; save(); location.hash = '#/'; render(); } };
}
let kmin = (() => { try { const v = localStorage.getItem('gpf-kmin'); return v === null ? EMBED : v === '1'; } catch (e) { return false; } })();   // stays folded across pages and reloads
function kpanel() {
  const list = db.notices.slice(0, 20).map((n) => `<div class="kk ${n.fresh ? 'new' : ''}"><div class="kh">${L('알림톡', 'KakaoTalk')} <span>→ ${esc(n.to)}</span></div><div class="kb">${esc(n.text)}</div><div class="kt">${esc(n.at)}</div></div>`).join('');
  // 11 Dec: a column on the right; the page makes room for it (open or folded), so it never covers a table
  $('#kpanel').className = 'kpanel' + (kmin ? ' min' : '');
  document.documentElement.classList.toggle('kp-open', !kmin);
  document.documentElement.classList.toggle('kp-min', kmin);
  $('#kpanel').innerHTML = kmin
    ? `<button id="kt" class="kfold" title="${L('알림톡 미리보기 (실제로 보내지 않음)', 'KakaoTalk preview (not really sent)')}" aria-label="${L('알림톡 미리보기 열기', 'Open KakaoTalk preview')}"><span class="kic">💬</span>${db.notices.length ? `<b class="kcount">${db.notices.length > 99 ? '99+' : db.notices.length}</b>` : ''}<span class="klabel">${L('알림톡', 'KakaoTalk')}</span></button>`
    : `<header><span>📱 ${L('알림톡 미리보기', 'KakaoTalk preview')} <small>${L('실제로 보내지 않음', 'not really sent')} · ${db.notices.length}</small></span><button id="kt">${L('접기', 'Fold')} ›</button></header>
   <div class="kl">${list || `<div class="empty">${L('아직 보낸 알림톡이 없어요.<br>신청·확정·출발을 누르면 여기에 떠요.', 'Nothing sent yet.<br>Sign-ups, confirmations and departures show here.')}</div>`}</div>`;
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
   <div class="hero"><div><div class="eyebrow">GPEIS · GP FRIENDS</div><h1>${L('우리 동네 친구와<br>함께 배워요', 'Learn together with<br>friends next door')}</h1>
     <p style="opacity:.85;margin:0 0 22px">${L('같은 동네, 비슷한 나이의 아이들이 검증된 GP 선생님과 1~4명 소그룹으로 만납니다. 선생님이 집으로 찾아가요.', 'Children of a similar age from the same neighborhood meet a checked GP teacher in groups of 1–4. The teacher comes to your home.')}</p>
     <a class="btn p" href="#/p" style="background:#e9b949;border-color:#e9b949;color:#26306a">${L('우리 동네 수업 찾기', 'Find classes near me')}</a> &nbsp;
     <a class="btn" href="#/t/apply" style="background:transparent;color:#fff;border-color:#8a93c4">${L('선생님 지원', 'Apply to teach')}</a></div>
     <div class="pic"><img src="img/gerry-wave.png" alt=""><img src="img/penny-wave.png" alt=""></div></div>
   <div class="steps">
     <div><b>${L('1 · 동네 고르기', '1 · Pick your area')}</b>${L('정확한 주소 대신 동네만', 'Only the neighborhood, not your address')}</div>
     <div><b>${L('2 · 수업 신청', '2 · Sign up')}</b>${L('모집 중인 반 또는 희망 등록', 'Join a class or ask for one')}</div>
     <div><b>${L('3 · 인원이 모이면 확정', '3 · Confirmed when enough join')}</b>${L('알림톡으로 알려드려요', 'We tell you by KakaoTalk')}</div>
     <div><b>${L('4 · 선생님 방문', '4 · Teacher visits')}</b>${L('주 1회, 1~4명 소그룹', 'Once a week, groups of 1–4')}</div>
   </div></div>
   <p class="muted" style="text-align:center;font-size:12.5px">${L('관리자 페이지는 메뉴에 없고 따로 주소로 들어갑니다 (예: gpeis.co.kr/admin) · 위 노란 줄에서 바로 가기', 'The admin pages are not in the menu; they have their own address (e.g. gpeis.co.kr/admin) · use the yellow bar above')}</p>`;
}
// ---------- parent ----------
function phone(title, body, nav, back) {
  return `<div class="wrap"><div class="stage"><div class="phone">
   <div class="ph-top">${back ? `<a href="${back}">‹</a>` : ''}<b style="flex:1">${title}</b>${nav === 'p' && db.me.dong ? `<a class="dong" href="#/p/dong">📍 ${esc(tx(db.me.dong))} ▾</a>` : ''}${nav === 't' ? `<button class="btn s" data-tpc="1" title="${L('같은 주소, 컴퓨터에서는 넓게 보여요', 'Same address; wider on a computer')}">💻 ${L('PC로 보기', 'PC view')}</button>` : ''}</div>
   <div class="ph-body">${body}</div>
   ${nav === 'p' ? pnav() : nav === 't' ? tnav() : ''}
  </div></div></div>`;
}
function pnav() {
  const r = location.hash;
  const a = (h, t) => `<a href="${h}" class="${r === h || (h === '#/p' && (r === '#/p' || r === '')) ? 'on' : ''}">${t}</a>`;
  return `<div class="ph-nav">${a('#/p', L('수업 찾기', 'Classes'))}${a('#/p/mine', L('내 신청', 'My sign-ups'))}${a('#/p/chats', L('GP 채팅', 'GP Chat'))}${a('#/p/wish', L('희망 등록', 'Request'))}${a('#/p/notice', L('공지', 'Notices') + (boardNew('p') ? ' •' : ''))}</div>`;
}
function myKids() { const f = fam(db.me.parent); return f ? f.kids.map((k) => k.id) : []; }

function parent(parts, q) {
  if (!db.me.parent && !db.me.sso) return phone(L('GP FRIENDS 로그인', 'GP FRIENDS log-in'), `
    <div style="text-align:center;padding:30px 6px 10px"><div style="font-size:22px;font-weight:700">GP FRIENDS</div><p class="muted">${L('GPEIS 계정 하나로 로그인해요', 'Log in with your GPEIS account')}</p></div>
    <div class="sso"><button data-sso style="background:#fee500;color:#191600">${L('카카오로 시작하기', 'Continue with Kakao')}</button><button data-sso style="background:#03c75a;color:#fff">${L('네이버로 시작하기', 'Continue with Naver')}</button><button data-sso style="background:#fff;border:1px solid var(--line)">${L('Google로 시작하기', 'Continue with Google')}</button></div>
    <p class="muted" style="font-size:12px;margin-top:18px">${L('시안: 아무 버튼이나 누르면 로그인돼요. 실제로는 GPEIS 플랫폼과 같은 로그인입니다.', 'Sample: any button logs you in. The real one uses the same log-in as the GPEIS platform.')}</p>`, null);
  if (!db.me.dong || parts[1] === 'dong') return phone(L('우리 동네 고르기', 'Pick your neighborhood'), `
    <p style="margin:4px 0 10px">${L('서울특별시 · <b>송파구</b>', 'Seoul · <b>Songpa-gu</b>')} <span class="muted" style="font-size:12px">${L('(1단계 지역)', '(first area)')}</span></p>
    <p class="muted" style="font-size:12.5px;margin:0 0 10px">${L('정확한 주소 대신 동네만 골라요.', 'Only the neighborhood, not your exact address.')}</p>
    <div class="chips">${DONGS.map((d) => `<button data-dong="${d}" class="${d === db.me.dong ? 'on' : ''}">${tx(d)}</button>`).join('')}</div>`, null, db.me.dong ? '#/p' : null);
  const sub = parts[1];
  if (sub === 'apply') return pApply(parts[2]);
  if (sub === 'wish') return pWish();
  if (sub === 'mine') return pMine();
  if (sub === 'chats') return pChats();
  if (sub === 'notice') return phone(L('공지사항', 'Notices'), boardList('p'), 'p');
  if (sub === 'chat') return pChats();
  return pList(q);
}
function classCard(c, forParent) {
  const n = c.kids.length, full = n >= c.max, t = teacher(c.teacher);
  const mine = c.kids.some((k) => myKids().includes(k));
  const pending = db.requests.some((r) => r.cls === c.id && r.fam === db.me.parent && r.status === 'new');
  let btn = `<a class="btn p s" href="#/p/apply/${c.id}">${L('신청', 'Sign up')}</a>`;
  if (mine) btn = `<span class="pill ok">${L('우리 아이 반', 'My child’s class')}</span>`;
  else if (pending) btn = `<span class="pill wait">${L('신청 완료 · GP 확인 중', 'Sent · GP is checking')}</span>`;
  else if (full) btn = `<span class="btn s">${L('대기 신청', 'Join waiting list')}</span>`;
  const priceNow = perChild(Math.max(n + (mine || pending ? 0 : 1), 1));
  return `<div class="cls">${prog(c.prog)}<div class="t">${esc(tx(c.name))} · ${esc(tx(c.dong))}</div>
    <div class="m">${L(`매주 ${c.day} ${c.time}`, `Every ${dy(c.day)} ${c.time}`)} · ${placeName(c)} · ${L(`${dateKo(c.start)} 시작`, `starts ${dateKo(c.start)}`)}${t ? ' · ' + L(esc(t.name) + ' 선생님', 'Teacher ' + esc(t.name)) : ''}</div>
    <div class="b"><span>${seats(n, c.max)}<b>${n}/${c.max}${L('명', '')}</b> ${c.status === 'confirmed' ? `<span class="pill ok">${L('확정', 'Confirmed')}</span>` : n < c.min ? `<span class="muted" style="font-size:12px">${L(`${c.min - n}명 더 모이면 확정`, `${c.min - n} more to confirm`)}</span>` : ''}</span>${btn}</div>
    ${forParent ? `<div class="m" style="margin-top:6px">${L(`아이당 ${won(priceNow)} / 1시간${n + 1 < 4 ? ' → 4명이면 50,000원' : ''} · 교재 월 ${won(BOOK)}`, `${won(priceNow)} per child / hour${n + 1 < 4 ? ' → ₩50,000 with 4 children' : ''} · books ${won(BOOK)} a month`)}</div>` : ''}</div>`;
}
function pList(q) {
  const all = q.get('all') === '1';
  const list = db.classes.filter((c) => c.status !== 'cancel' && (all || c.dong === db.me.dong));
  return phone('GP FRIENDS', `
    <div class="chips" style="margin-bottom:10px"><button data-go="#/p" class="${all ? '' : 'on'}">${L('우리 동네', 'My area')}</button><button data-go="#/p?all=1" class="${all ? 'on' : ''}">${L('송파 전체', 'All of Songpa')}</button></div>
    ${list.map((c) => classCard(c, true)).join('') || `<div class="cls"><div class="t">${L(`${esc(db.me.dong)}에는 아직 모집 중인 반이 없어요`, `No classes are recruiting in ${esc(tx(db.me.dong))} yet`)}</div><div class="m">${L('희망 수업을 남기면 같은 동네 친구가 모일 때 GP가 반을 열어요.', 'Leave a request and GP opens a class when enough children nearby join.')}</div></div>`}
    <div style="text-align:center;margin-top:12px"><a class="btn" href="#/p/wish">${L('원하는 수업이 없어요 → 희망 등록', 'Can’t find a class? → Request one')}</a></div>`, 'p');
}
function parentFields(f) {
  const k = f && f.kids[0];
  return `<label class="fld"><span>${L('보호자 이름', 'Parent’s name')}</span><input name="parent" value="${esc(f ? f.parent : '')}" placeholder="${L('예: 김지현', 'e.g. Jihyun Kim')}"></label>
    <label class="fld"><span>${L('휴대폰 번호 (문자 인증)', 'Mobile number (text check)')}</span><input name="phone" value="${esc(f ? f.phone : '')}" placeholder="010-0000-0000"></label>
    <label class="fld"><span>${L('아이 이름 또는 별명', 'Child’s name or nickname')}</span><input name="kid" value="${esc(k ? k.name : '')}" placeholder="${L('예: 서아', 'e.g. Seoa')}"></label>
    <label class="fld"><span>${L('나이·학년', 'Age / grade')}</span><select name="age">${AGES.map((a) => `<option value="${a}" ${k && k.age === a ? 'selected' : ''}>${tx(a)}</option>`).join('')}</select></label>
    <label class="fld"><span>${L('다니는 유치원·학교 (선택)', 'Kindergarten or school (optional)')}</span><input name="school" placeholder="${L('예: 잠실 ○○유치원', 'e.g. Jamsil ○○ Kindergarten')}"></label>
    <label class="chk"><input type="checkbox" name="host" ${f && f.host ? 'checked' : ''}> ${L('우리 집에서 수업할 수 있어요 (호스트 가정)', 'Lessons can be held at our home (host family)')}</label>
    <label class="chk"><input type="checkbox" name="a1" ${f ? 'checked' : ''}> ${L('[필수] 개인정보 수집·이용 동의', '[Required] I agree to the collection and use of personal data')}</label>
    <label class="chk"><input type="checkbox" name="a2" ${f ? 'checked' : ''}> ${L('[필수] 만 14세 미만 아이의 보호자(법정대리인) 동의', '[Required] Consent as the legal guardian of a child under 14')}</label>
    <label class="chk"><input type="checkbox" name="a3"> ${L('[선택] 새 수업 소식 받기', '[Optional] Tell me about new classes')}</label>
    <div class="err" id="err"></div>`;
}
function pApply(cid) {
  const c = cls(cid); if (!c) return pList(new URLSearchParams());
  const f = fam(db.me.parent);
  return phone(L(esc(c.name) + ' 신청', 'Sign up · ' + esc(tx(c.name))), `${classCard(c, true)}<form id="applyF">${parentFields(f)}<button class="big" type="submit">${L('신청하기', 'Sign up')}</button></form>`, 'p', '#/p');
}
function pWish() {
  const f = fam(db.me.parent);
  return phone(L('희망 수업 등록', 'Request a class'), `<p class="muted" style="font-size:12.5px;margin:0 0 10px">${L('같은 동네·비슷한 나이 친구가 모이면 GP가 새 반을 열고 알려드려요.', 'When enough children of a similar age nearby ask, GP opens a new class and tells you.')}</p>
    <form id="wishF">
    <label class="fld"><span>${L('프로그램', 'Program')}</span><select name="prog">${Object.keys(PROGS).map((p) => `<option value="${p}">${PROGS[p].name}</option>`).join('')}</select></label>
    <label class="fld"><span>${L('원하는 요일·시간', 'Preferred day and time')}</span><input name="when" placeholder="${L('예: 토요일 오전, 평일 4시 이후', 'e.g. Saturday morning, weekdays after 4')}"></label>
    <label class="fld"><span>${L('원하는 인원', 'Group size')}</span><select name="size"><option value="상관없음">${L('상관없음', 'Any')}</option><option>1:1</option><option>1:2</option><option>1:3–1:4</option></select></label>
    ${parentFields(f)}<button class="big" type="submit">${L('희망 등록', 'Send request')}</button></form>`, 'p', '#/p');
}
function pMine() {
  const f = fam(db.me.parent);
  if (!f) return phone(L('내 신청', 'My sign-ups'), `<div class="cls"><div class="t">${L('아직 신청한 수업이 없어요', 'No sign-ups yet')}</div><div class="m">${L('수업 찾기에서 신청하거나 희망 수업을 등록해 보세요.', 'Sign up under Classes, or request a class.')}</div></div>`, 'p');
  const ids = f.kids.map((k) => k.id);
  const inCls = db.classes.filter((c) => c.kids.some((k) => ids.includes(k)));
  const reqs = db.requests.filter((r) => r.fam === f.id && r.status !== 'done');
  return phone(L('내 신청', 'My sign-ups'), `
    ${inCls.map((c) => `<div class="cls">${prog(c.prog)}<div class="t">${esc(tx(c.name))} · ${esc(tx(c.dong))}</div>
      <div class="m">${L(`매주 ${c.day} ${c.time}`, `Every ${dy(c.day)} ${c.time}`)} · ${L(esc((teacher(c.teacher) || {}).name || '') + ' 선생님', 'Teacher ' + esc((teacher(c.teacher) || {}).name || ''))}</div>
      <div class="b"><span>${seats(c.kids.length, c.max)}${c.kids.length}/${c.max}${L('명', '')} ${stPill(c)}</span><a class="btn s" href="#/p/chats">${L('GP에게 묻기', 'Ask GP')}</a></div>
      <div class="m" style="margin-top:6px">${c.status === 'confirmed' ? L(`첫 수업 ${dateKo(c.start)} · 아이당 ${won(perChild(c.kids.length))} × 4회 + 교재 ${won(BOOK)}`, `First lesson ${dateKo(c.start)} · ${won(perChild(c.kids.length))} per child × 4 lessons + books ${won(BOOK)}`) : L(`${Math.max(c.min - c.kids.length, 0)}명 더 모이면 확정돼요`, `Confirmed when ${Math.max(c.min - c.kids.length, 0)} more join`)}</div></div>`).join('')}
    ${reqs.map((r) => `<div class="cls">${prog(r.prog)}<div class="t">${r.type === 'wish' ? L('희망 등록', 'Class request') : L(esc((cls(r.cls) || {}).name) + ' 신청', 'Sign-up · ' + esc(tx((cls(r.cls) || {}).name)))}</div><div class="m">${[nm(kid(r.kid).name), tx(r.when), atx(r.at)].filter(Boolean).map(esc).join(' · ')}</div><div class="b"><span class="pill wait">${L('GP 확인 중', 'GP is checking')}</span></div></div>`).join('')}
    ${!inCls.length && !reqs.length ? `<div class="cls"><div class="t">${L('아직 신청한 수업이 없어요', 'No sign-ups yet')}</div></div>` : ''}`, 'p');
}
function pChats() {
  const f = fam(db.me.parent);
  const mineC = db.classes.filter((c) => c.status === 'confirmed' && c.kids.some((k) => f.kids.some((x) => x.id === k)));
  return phone(L('GP 채팅', 'GP Chat'), `<div class="gpc-head">💬 ${L('GP FRIENDS와 1:1 채팅 · 평일 10–18시 답변', 'One-to-one chat with GP FRIENDS · answers on weekdays 10 am – 6 pm')}</div>
    <div class="quick">${QUICK.map(([k, t]) => `<button class="chip-btn" data-quick="${k}">${t}</button>`).join('')}</div>
    ${mineC.length > 1 ? `<select id="qCls" class="qcls">${mineC.map((c) => `<option value="${c.id}">${esc(tx(c.name))}</option>`).join('')}</select>` : `<input type="hidden" id="qCls" value="${(mineC[0] || {}).id || ''}">`}
    ${gpChatBox(f.id, f.id)}`, 'p');
}
function gpChatBox(fid, me) {
  const f = fam(fid), msgs = db.gpchat[fid] || [];
  return `<div class="chat" id="chat">${msgs.map((m) => { const mine = m.by === me || (me === 'gp' && m.by === 'gp'); return `<div class="msg ${m.by === 'gp' ? 'gp' : mine ? 'me' : ''}"><small>${m.by === 'gp' ? 'GP FRIENDS' : esc(nm(f.parent))}${m.at ? ' · ' + esc(atx(m.at)) : ''}</small>${m.kind === 'absent' || m.kind === 'late' ? '📩 ' : ''}${esc(tx(m.text))}${m.kind === 'absent' || m.kind === 'late' ? `<br><span class="fw">${L('선생님 수업 카드에도 바로 보여요', 'The teacher sees this on the lesson card too')}</span>` : ''}</div>`; }).join('') || `<div class="sys">${L('아직 메시지가 없어요', 'No messages yet')}</div>`}
    <div class="sys">🔒 ${L('GP와 보호자만 보는 채팅이에요 · 선생님에게 필요한 내용은 GP가 전해요', 'Only GP and you see this chat · GP passes on what the teacher needs to know')}</div></div>
    <form class="chatin" id="gpcF" data-fid="${fid}" data-me="${me}"><input name="t" placeholder="${L('메시지 입력…', 'Type a message…')}" autocomplete="off"><button class="btn p s">${L('보내기', 'Send')}</button></form>`;
}
// what parents told GP that the teacher needs today (결석 / 늦어요), per class
const tNotes = (c) => Object.entries(db.gpchat).flatMap(([fid, ms]) => ms.filter((m) => (m.kind === 'absent' || m.kind === 'late') && m.cls === c.id && /^오늘/.test(m.at || '')).map((m) => ({ ...m, fid })));

// ---------- teacher ----------
function tnav() {
  const r = location.hash;
  const a = (h, t) => `<a href="${h}" class="${r === h ? 'on' : ''}">${t}</a>`;
  return `<div class="ph-nav">${a('#/t', L('내 수업', 'My lessons'))}${a('#/t/notice', L('공지', 'Notices') + (boardNew('t') ? ' •' : ''))}${a('#/t/me', L('내 정보', 'My info'))}</div>`;
}
function teacherView(parts) {
  if (parts[1] === 'apply') return tApply();
  const me = teacher(db.me.teacher);
  const mine = db.classes.filter((c) => c.teacher === me.id && c.status !== 'cancel');
  if (db.me.tpc) return tDesk(parts, me, mine);
  if (parts[1] === 'me') {
    const conf = mine.filter((c) => c.status === 'confirmed');
    const pay = conf.reduce((s, c) => s + GROUP[Math.min(c.kids.length, 4)] * 4 * share(c.kids.length), 0);
    return phone(L('내 정보', 'My info'), `<div class="lesson"><b>${esc(me.name)}</b> · ${esc(tx(me.visa))} <span class="pill ok">${L('가정 방문 가능', 'Home visits OK')}</span><div class="muted" style="font-size:12.5px;margin-top:6px">${esc(tx(me.ages))} · ${esc(tx(me.dongs))} · ${esc(tx(me.times))}</div></div>
      <div class="lesson"><b>${L('3월 예상 수입', 'Expected pay for March')}</b><div style="font-size:24px;font-weight:700;margin-top:4px">${won(Math.round(pay))}</div><div class="muted" style="font-size:12.5px">${L(`확정 반 ${conf.length}개 · 주 1회 × 4회 · 2명 이상 6:4, 1명 5:5`, `${conf.length} confirmed classes · once a week × 4 · 2+ children: 60% to you, 1 child: 50%`)}</div></div>`, 't');
  }
  if (parts[1] === 'end') {
    return phone(L('수업 기록', 'Lesson record'), tEnd(cls(parts[2])), 't', '#/t');
  }
  if (parts[1] === 'week') return phone(L('이번 주', 'This week'), tWeekList(mine), 't', '#/t');
  if (parts[1] === 'notice') return phone(L('공지사항', 'Notices'), boardList('t'), 't');
  return phone(L('오늘 수업', 'Today’s lessons'), tLessons(mine), 't');
}
function tLessons(mine) {
  const conf = mine.filter((c) => c.status === 'confirmed');
  return `
    ${conf.map((c) => {
      const h = fam(c.host);
      const doneToday = c.lessons.length && c.lessons[c.lessons.length - 1].today;
      return `<div class="lesson"><div class="muted" style="font-size:12.5px">${c.id === 'c1' ? L('오늘', 'Today') : L('다음 수업 · ' + c.day + '요일', 'Next lesson · ' + dy(c.day))} ${c.time} · ${esc(tx(c.dong))}</div>
        <div style="font-weight:700;margin:2px 0">${prog(c.prog)} ${esc(tx(c.name))}</div>
        <div class="muted" style="font-size:12.5px">${c.kids.map((k) => esc(nm(kid(k).name))).join(' · ')} (${c.kids.length}${L('명', ' children')})</div>
        ${tNotes(c).map((m) => `<div class="tnote">📩 ${esc(nm(kid(m.kid).name))} · ${m.kind === 'absent' ? L('오늘 결석', 'absent today') : L('10분 늦어요', '10 min late')} <span class="muted">(${L('보호자 → GP', 'parent → GP')}, ${esc(atx(m.at).replace(/^(오늘|Today) /, ''))})</span></div>`).join('')}
        <div style="font-size:12.5px;margin-top:6px">📍 ${h ? L(esc(nm(h.parent.replace(/ (엄마|아빠)$/, ''))) + '네 · ', esc(nm(h.parent.replace(/ (엄마|아빠)$/, ''))) + '’s home · ') : ''}${L('○○아파트 1○○동', '○○ Apt, Bldg 1○○')} <span class="muted">${L('(수업 날만 보임)', '(shown on lesson days only)')}</span></div>
        <div style="margin-top:8px">${matLink(c)}</div>
        ${doneToday ? `<button class="big done" disabled>✓ ${L('오늘 수업 기록 보냄', 'Today’s record sent')}</button>`
          : c.departed ? `<button class="big done" disabled>✓ ${L('출발 알림 보냄', 'Departure sent')} · ${esc(atx(c.departed))}</button><a class="btn" style="width:100%;justify-content:center;margin-top:8px" href="#/t/end/${c.id}">${L('수업 끝 · 출석 남기기', 'Lesson finished · take attendance')}</a>`
          : `<button class="big g" data-depart="${c.id}">${L('출발해요 🚶', 'I’m on my way 🚶')}</button><div class="muted" style="font-size:11.5px;margin-top:6px;text-align:center">${L(`누르면 보호자에게 "${esc(teacher(c.teacher).name)} 선생님이 출발했어요" 알림톡`, `Sends parents a KakaoTalk: "Teacher ${esc(teacher(c.teacher).name)} is on the way"`)}</div>`}</div>`;
    }).join('') || `<div class="lesson">${L('오늘 확정된 수업이 없어요.', 'No confirmed lessons today.')}</div>`}
    ${mine.filter((c) => c.status === 'open').map((c) => `<div class="lesson" style="opacity:.75"><div class="muted" style="font-size:12.5px">${L(`모집 중 · 매주 ${c.day} ${c.time}`, `Recruiting · every ${dy(c.day)} ${c.time}`)}</div><b>${prog(c.prog)} ${esc(tx(c.name))}</b> <span class="muted" style="font-size:12.5px">${c.kids.length}/${c.max}${L('명', '')}</span><div style="margin-top:6px">${matLink(c, true)}</div></div>`).join('')}`;
}
function tEnd(c) {
  return `<div class="lesson">${prog(c.prog)} <b>${esc(tx(c.name))}</b><div class="muted" style="font-size:12.5px">${L('오늘', 'Today')} ${c.time}</div></div>
     <form id="endF" data-cid="${c.id}"><div class="lesson"><b style="font-size:13px">${L('출석', 'Attendance')}</b>${c.kids.map((k) => `<label class="chk"><input type="checkbox" name="att" value="${k}" checked> ${esc(nm(kid(k).name))}</label>`).join('')}</div>
     <label class="fld"><span>${L('한 줄 메모 (보호자에게 알림톡으로 가요)', 'One-line note (sent to parents by KakaoTalk)')}</span><input name="note" value="Great job today! We read 'Fox in a Box' and everyone spoke in full sentences."></label>
     <button class="big g" type="submit">${L('수업 끝 · 기록 보내기', 'Lesson finished · send record')}</button></form>`;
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
  return DAYS.map((d) => { const cs = mine.filter((c) => c.day === d); return cs.length ? `<div class="lesson"><b>${L(d + '요일', dy(d))}</b>${cs.map((c) => `<div style="font-size:13px;margin-top:4px">${c.time} · ${prog(c.prog)} ${esc(tx(c.name))} <span class="muted">${c.status === 'confirmed' ? L('확정', 'confirmed') : L('모집 중 ', 'recruiting ') + c.kids.length + '/' + c.max}</span> ${matLink(c, true)}</div>`).join('')}</div>` : ''; }).join('') || `<div class="lesson">${L('이번 주 수업이 없어요.', 'No lessons this week.')}</div>`;
}
function tWeekGrid(me, mine) {
  const hours = [10, 11, 12, 13, 14, 15, 16, 17, 18];
  return `<table class="tt"><tr><th></th>${DAYS.map((d) => `<th>${dy(d)}</th>`).join('')}</tr>
   ${hours.map((h) => `<tr><td class="hr">${h}:00</td>${DAYS.map((d) => {
     const c = mine.find((x) => x.day === d && parseInt(x.time, 10) === h);
     if (c) return `<td><div class="blk ${c.status === 'confirmed' ? 'ok' : 'open'}"><b>${esc(tx(c.name))}</b><span>${esc(tx(c.dong))} · ${c.status === 'confirmed' ? L(c.kids.length + '명 확정', c.kids.length + ' confirmed') : L('모집 중 ', 'recruiting ') + c.kids.length + '/' + c.max}</span>${matLink(c, true)}</div></td>`;
     return `<td class="${tFree(me, d, h) ? 'free' : ''}"></td>`;
   }).join('')}</tr>`).join('')}</table>
   <p class="muted" style="font-size:12px;margin:8px 0 0"><span class="sw free"></span> ${L('내가 적은 가능한 시간', 'The times I said I can teach')} (${esc(tx(me.times))})</p>`;
}
function tSide(on, me) {
  const a = (k, t) => `<a class="${on === k ? 'on' : ''}" href="#/t${k ? '/' + k : ''}">${t}</a>`;
  return `<nav class="side"><div class="logo">GP FRIENDS</div><div class="role">${L('선생님', 'Teacher')} · ${esc(me.name)}</div>
   ${a('', L('오늘', 'Today'))}${a('week', L('이번 주 시간표', 'This week’s timetable'))}${a('notice', L('공지사항', 'Notices') + badge(boardNew('t')))}${a('me', L('내 정보·수입', 'My info & pay'))}
   <div class="out"><a href="#/t" data-tpc="0">📱 ${L('휴대폰 화면으로', 'Phone view')}</a></div></nav>`;
}
function tPay(c) { const n = Math.min(c.kids.length, 4), m = GROUP[n] * 4; return { n, m, mine: Math.round(m * share(n)) }; }
function tDesk(parts, me, mine) {
  const s = parts[1] || '';
  const frame = (on, body) => `<div class="wrap"><div class="pcnote">💻 ${L('선생님 PC 화면 · 같은 주소로 들어가면 컴퓨터에서는 이렇게 넓게, 휴대폰에서는 폰 화면으로 보여요', 'Teacher PC view · the same address shows this wide view on a computer and the phone view on a phone')}</div><div class="desk">${tSide(on, me)}<div class="main">${body}</div></div></div>`;
  const conf = mine.filter((c) => c.status === 'confirmed');
  const pay = conf.reduce((x, c) => x + tPay(c).mine, 0);
  if (s === 'week') return frame('week', `<div class="top"><h2>${L('이번 주 시간표', 'This week’s timetable')}</h2><span class="muted">${L('2027년 3월 첫째 주', 'First week of March 2027')}</span></div><div class="card">${tWeekGrid(me, mine)}</div>`);
  if (s === 'me') return frame('me', `<div class="top"><h2>${L('내 정보·수입', 'My info & pay')}</h2><span class="btn">${L('3월 명세서 내려받기', 'Download March statement')}</span></div>
     <div class="grid2"><div class="card"><h3>${L('3월 예상 수입', 'Expected pay for March')}</h3>
      <table><tr><th>${L('반', 'Class')}</th><th>${L('인원', 'Children')}</th><th>${L('한 달 수업료', 'Monthly fees')}</th><th>${L('나눔', 'Split')}</th><th>${L('내 몫', 'My share')}</th></tr>${conf.map((c) => { const x = tPay(c); return `<tr><td>${prog(c.prog)} ${esc(tx(c.name))}</td><td>${x.n}${L('명', '')}</td><td>${x.m.toLocaleString()}</td><td>${x.n === 1 ? '5 : 5' : '6 : 4'}</td><td><b>${x.mine.toLocaleString()}</b></td></tr>`; }).join('')}
      <tr><td colspan="4" style="text-align:right"><b>${L('합계', 'Total')}</b></td><td><b>${won(pay)}</b></td></tr></table>
      <p class="muted" style="font-size:12px;margin:8px 0 0">${L('주 1회 × 4회 기준 · 모집 중인 반은 확정되면 더해져요', 'Based on once a week × 4 · recruiting classes are added once confirmed')}</p></div>
     <div class="card"><h3>${esc(me.name)} <span class="pill blue">${esc(tx(me.visa))}</span> ${me.home ? `<span class="pill ok">${L('가정 방문 가능', 'Home visits OK')}</span>` : ''}</h3>
      <dl class="kv"><dt>${L('맡은 프로그램', 'Programs')}</dt><dd>${me.progs.map(prog).join(' ')}</dd><dt>${L('과목', 'Subjects')}</dt><dd>${esc((me.subj || []).map(tx).join(' · '))}</dd><dt>${L('나이', 'Ages')}</dt><dd>${esc(tx(me.ages))}</dd><dt>${L('동네', 'Areas')}</dt><dd>${esc(tx(me.dongs))}</dd><dt>${L('가능한 시간', 'Available')}</dt><dd>${esc(tx(me.times))}</dd><dt>${L('경력', 'Experience')}</dt><dd>${esc(tx(me.exp))}</dd></dl></div></div>`);
  if (s === 'notice') return frame('notice', `<div class="top"><h2>${L('공지사항', 'Notices')}</h2><span class="muted">${L('GP 본사가 올리는 안내예요 · 제목을 누르면 열려요', 'From the GP office · click a title to open it')}</span></div><div class="card" style="max-width:760px">${boardList('t')}</div>`);
  if (s === 'end') return frame('', `<div class="top"><h2>${L('수업 기록', 'Lesson record')}</h2></div><div class="card" style="max-width:560px">${tEnd(cls(parts[2]))}</div>`);
  const notes = mine.flatMap((c) => tNotes(c).map((m) => ({ c, m })));
  return frame('', `<div class="top"><h2>${L('오늘 · 3월 2일 (화)', 'Today · Tue 2 March')}</h2><span class="muted">${L(esc(me.name) + ' 선생님, 안녕하세요', 'Hello, ' + esc(me.name))}</span></div>
    <div class="stats" style="grid-template-columns:repeat(3,1fr)"><div class="stat"><b>${conf.length}</b><span>${L('확정된 반', 'Confirmed classes')}</span></div><div class="stat"><b>${mine.filter((c) => c.status === 'open').length}</b><span>${L('모집 중인 반', 'Recruiting classes')}</span></div><a class="stat" href="#/t/me"><b>${won(pay)}</b><span>${L('3월 예상 수입', 'Expected pay for March')}</span></a></div>
    <div class="grid2"><div>${tLessons(mine)}</div>
     <div>${(() => { const b = boardFor('t')[0]; return b ? `<a class="card bd-top" href="#/t/notice"><span class="pill blue">${L('공지', 'Notice')}</span> <b>${esc(tx(b.title))}</b>${boardNew('t') ? ` <span class="pill wait">${L('새 공지', 'New')} ${boardNew('t')}</span>` : ''}<span class="muted">${esc(atx(b.at))} ›</span></a>` : ''; })()}
      <div class="card" style="margin-bottom:16px"><h3>${L('이번 주', 'This week')} <a class="muted" style="font-size:12px;font-weight:400" href="#/t/week">${L('시간표 크게 보기', 'Full timetable')} ›</a></h3>${tWeekList(mine).replace(/class="lesson"/g, 'class="wk"')}</div>
      <div class="card"><h3>${L('오늘 보호자 알림', 'Today’s notes from parents')} <span class="muted" style="font-size:12px;font-weight:400">· ${L('보호자가 GP에게 보낸 것 중 선생님이 알아야 할 것', 'what parents told GP that you need to know')}</span></h3>${notes.map(({ c, m }) => `<div class="crow"><b>${esc(tx(c.name))}</b> ${esc(nm(kid(m.kid).name))} · ${m.kind === 'absent' ? L('오늘 결석', 'absent today') : L('10분 늦어요', '10 min late')}<span>${esc(atx(m.at))}</span></div>`).join('') || `<p class="muted" style="margin:0">${L('오늘은 없어요', 'None today')}</p>`}
       <p class="muted" style="font-size:12px;margin:10px 0 0">${L('보호자와 직접 채팅하지 않아요. 궁금한 점은 GP 본사(지사)로 연락해요.', 'You don’t chat with parents directly. Contact the GP office (or your branch) with any questions.')}</p></div></div></div>`);
}
function tApply() {
  return phone(L('GP FRIENDS 선생님 지원', 'Apply to teach with GP FRIENDS'), `<p class="muted" style="font-size:12.5px;margin:0 0 10px">${L('GP가 서류 확인, 면접·시범 수업, 범죄경력 조회 후 등록합니다. 학부모 연락처는 공유되지 않아요.', 'GP checks your documents, holds an interview and a trial lesson, and runs a criminal record check before you are registered. Parents’ contact details are never shared.')}</p>
   <form id="tF">
   <label class="fld"><span>${L('이름', 'Name')}</span><input name="name" placeholder="${L('예: Olivia Choi', 'e.g. Olivia Choi')}"></label>
   <label class="fld"><span>${L('휴대폰', 'Mobile')}</span><input name="phone" placeholder="010-0000-0000"></label>
   <label class="fld"><span>${L('국적·체류 자격', 'Nationality / visa')}</span><select name="visa" id="visaSel"><option>F-6</option><option>F-4</option><option>F-5</option><option>F-2</option><option value="대한민국">${L('대한민국', 'Korean citizen')}</option><option>E-2</option></select></label>
   <div class="err" id="e2" style="color:var(--warn)"></div>
   <div class="fld"><span>${L('가르칠 수 있는 과목 (모두 고르기)', 'Subjects you can teach (pick all)')}</span><div class="ticks">${SUBJ.map((x) => `<label><input type="checkbox" name="subj" value="${x}"><i>${tx(x)}</i></label>`).join('')}</div></div>
   <div class="fld"><span>${L('가르칠 수 있는 나이', 'Ages you can teach')}</span><div class="ticks">${AGEG.map((x) => `<label><input type="checkbox" name="age" value="${x}"><i>${tx(x)}</i></label>`).join('')}</div></div>
   <p class="muted" style="font-size:11.5px;margin:-4px 0 10px">${L('어떤 GP 프로그램(Let\'s Go Readers, Fresh Math 등)을 맡을지는 면접·교육 후 GP가 정해요.', 'GP decides which programs you teach (Let\'s Go Readers, Fresh Math …) after the interview and training.')}</p>
   <label class="fld"><span>${L('활동 가능한 동네', 'Neighborhoods you can cover')}</span><input name="dongs" placeholder="${L('예: 잠실3동, 신천동', 'e.g. Jamsil 3-dong, Sincheon-dong')}"></label>
   <label class="fld"><span>${L('가능한 요일·시간', 'Days and times you can teach')}</span><input name="times" placeholder="${L('예: 평일 15–19시', 'e.g. weekdays 3–7 pm')}"></label>
   <label class="fld"><span>${L('아이들을 가르친 경력', 'Experience teaching children')}</span><input name="exp" placeholder="${L('기관, 기간, 나이대', 'Where, how long, which ages')}"></label>
   <label class="chk"><input type="checkbox" name="a1"> ${L('[필수] 개인정보 수집·이용 동의', '[Required] I agree to the collection and use of personal data')}</label>
   <label class="chk"><input type="checkbox" name="a2"> ${L('[필수] 등록 전 성범죄·아동학대 범죄경력 조회 동의', '[Required] I agree to a sexual-offence and child-abuse record check before registration')}</label>
   <div class="err" id="err"></div>
   <button class="big" type="submit">${L('지원하기', 'Send application')}</button></form>`, null, '#/');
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
   ${a('', '오늘')}${a('classes', '반 관리')}${a('inbox', '신청함', n.inbox)}${a('families', '학부모·아이')}${a('teachers', '선생님', n.t)}${a('chats', 'GP 채팅', waiting().length)}${a('board', '공지사항')}${a('money', '정산')}
   <div class="out"><a href="#/admin" data-logout>로그아웃</a></div></nav>`;
}
const desk = (on, body) => `<div class="wrap"><div class="desk">${side(on)}<div class="main">${body}</div></div></div>`;

function admin(parts, q) {
  if (!db.me.admin) return adminLogin();
  const s = parts[1] || '';
  if (!IN_AREA) return desk(s, `<div class="top"><h2>GP FRIENDS</h2><span class="muted">지역: ${esc(AREA.map((a) => a.replace('서울특별시 ', '')).join(' · '))}</span></div><div class="card"><p style="margin:0">이 지사 지역에는 아직 GP FRIENDS 반·신청·선생님이 없어요.</p><p class="muted" style="margin:8px 0 0;font-size:12.5px">시안 데이터는 모두 송파구예요. 송파지사로 로그인하면 보여요.</p></div>`);
  if (s === 'classes') return desk('classes', aClasses());
  if (s === 'class') return desk('classes', aClass(parts[2]));
  if (s === 'inbox') return desk('inbox', aInbox());
  if (s === 'new') return desk('classes', aNew(q));
  if (s === 'teachers') return desk('teachers', aTeachers());
  if (s === 'teacher') return desk('teachers', aTeacher(parts[2]));
  if (s === 'families') return desk('families', aFamilies());
  if (s === 'family') return desk('families', aFamily(parts[2]));
  if (s === 'chats') return desk('chats', aChats());
  if (s === 'chat') return desk('chats', aChats(parts[2]));
  if (s === 'money') return desk('money', aMoney());
  if (s === 'board') return desk('board', aBoard());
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
  const wait = waiting().length;
  return `<div class="top"><h2>오늘 · 12월 8일 (화)</h2><span class="muted">지역: 송파구 전체 ▾</span></div>
   <div class="stats">
    <a class="stat ${newReq ? 'hot' : ''}" href="#/admin/inbox"><b>${newReq}</b><span>새 신청·희망</span></a>
    <a class="stat ${wait ? 'hot' : ''}" href="#/admin/chats"><b>${wait}</b><span>답을 기다리는 GP 채팅</span></a>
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
   <div class="card"><h3>보호자 GP 채팅</h3><p class="muted" style="margin:-4px 0 10px;font-size:12.5px">선생님과 보호자는 직접 채팅하지 않아요. 보호자는 GP와 1:1로 이야기해요.</p>
    ${c.kids.map((k) => { const x = kid(k), m = (db.gpchat[x.fam.id] || []).slice(-1)[0]; return `<a class="crow" href="#/admin/chat/${x.fam.id}"><b>${esc(x.fam.parent)}</b> <span class="muted" style="display:inline;font-size:12px">${esc(x.name)}</span><span>${m ? esc(m.text) : '아직 메시지가 없어요'}</span></a>`; }).join('')}</div></div>`;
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
  const pend = db.teachers.filter((t) => t.status === 'pending'), act = db.teachers.filter((t) => t.status === 'active' || t.status === 'paused');
  const STEPS = [['apply', '지원서 접수'], ['docs', '서류 원본 확인'], ['interview', '면접·시범 수업'], ['record', '성범죄·아동학대 경력 조회']];
  const card = (t) => {
    const next = STEPS.find(([k]) => !t.steps[k]);
    return `<div class="card" style="margin-bottom:16px"><h3><a href="#/admin/teacher/${t.id}">${esc(t.name)}</a> <span class="pill ${t.visa === 'E-2' ? 'wait' : 'blue'}">${esc(t.visa)}</span> ${t.home ? '<span class="pill ok">가정 방문 가능</span>' : '<span class="pill bad">가정 방문 불가</span>'}</h3>
     ${!t.home ? '<p style="margin:0 0 8px;font-size:13px">E-2 비자는 비자를 받은 근무처에서만 가르칠 수 있어 <b>가정 방문 수업을 배정할 수 없습니다.</b></p>' : ''}
     <dl class="kv" style="margin-bottom:10px"><dt>과목</dt><dd>${esc((t.subj || []).join(' · ') || '-')}</dd><dt>나이</dt><dd>${esc(t.ages)}</dd><dt>동네·시간</dt><dd>${esc(t.dongs)} · ${esc(t.times)}</dd><dt>경력</dt><dd>${esc(t.exp)}${t.cert ? ' · ' + esc(t.cert) : ''}</dd></dl>
     ${STEPS.map(([k, n]) => `<div class="st ${t.steps[k] ? 'done' : next && next[0] === k ? 'now' : ''}">${t.steps[k] ? '✓' : next && next[0] === k ? '●' : '○'} ${n} <span>${t.steps[k] ? esc(t.steps[k]) : next && next[0] === k ? `<button class="btn s" data-step="${t.id}|${k}">확인 완료</button>` : ''}</span></div>`).join('')}
     <div class="ticks pg" style="margin:10px 0 6px"><span class="muted" style="font-size:12px;width:100%">맡길 프로그램 (GP가 정함 · 과목에서 추천)</span>${['lgr', 'pbl', 'fm', 'rd'].map((p) => `<label><input type="checkbox" name="ap-${t.id}" value="${p}" ${suggestProgs(t).includes(p) ? 'checked' : ''}><i>${PROGS[p].name}</i></label>`).join('')}</div>
     <div class="st ${!next ? 'now' : ''}">○ 승인 <span>${!next ? (CAN_APPROVE ? `<button class="btn p s" data-approve="${t.id}">승인하고 알림톡</button>` : '<span class="pill grey">승인은 본사가 해요</span>') : ''}</span></div></div>`;
  };
  return `<div class="top"><h2>선생님</h2><span class="muted">승인 대기 ${pend.length} · 활동 중 ${act.length}</span></div>
   <div class="grid2"><div>${pend.map(card).join('') || '<div class="card muted">승인 기다리는 선생님이 없어요</div>'}</div>
   <div class="card"><h3>활동 중인 선생님 <span class="muted" style="font-size:12px;font-weight:400">· 누르면 자세히</span></h3>${act.map((t) => `<a class="list-row trow" href="#/admin/teacher/${t.id}"><div><b>${esc(t.name)}</b> · ${esc(t.visa)} ${t.home ? '' : '<span class="pill bad">방문 불가</span>'} ${t.status === 'paused' ? '<span class="pill grey">멈춤</span>' : ''}<br>${t.progs.map(prog).join(' ')}</div><span class="muted">반 ${db.classes.filter((c) => c.teacher === t.id && c.status !== 'cancel').length}개 ›</span></a>`).join('')}</div></div>`;
}
// 11 Dec: one teacher's details for GP (or the 지사): profile, programmes, classes, lessons, pay this month, parents' notes
function aTeacher(id) {
  const t = teacher(id);
  if (!t) return '<p class="muted">선생님을 찾을 수 없어요</p>';
  const mine = db.classes.filter((c) => c.teacher === t.id && c.status !== 'cancel'), conf = mine.filter((c) => c.status === 'confirmed');
  const pay = conf.reduce((x, c) => x + tPay(c).mine, 0);
  const lessons = mine.flatMap((c) => c.lessons.map((l) => ({ c, l })));
  const notes = mine.flatMap((c) => tNotes(c).map((m) => ({ c, m })));
  const STEPS = [['apply', '지원서 접수'], ['docs', '서류 원본 확인'], ['interview', '면접·시범 수업'], ['record', '성범죄·아동학대 경력 조회']];
  return `<a class="back" href="#/admin/teachers">← 선생님</a>
   <div class="top"><h2>${esc(t.name)} <span class="pill ${t.visa === 'E-2' ? 'wait' : 'blue'}">${esc(t.visa)}</span> ${t.home ? '<span class="pill ok">가정 방문 가능</span>' : '<span class="pill bad">가정 방문 불가</span>'} ${t.status === 'paused' ? '<span class="pill grey">활동 멈춤</span>' : t.status === 'pending' ? '<span class="pill wait">승인 전</span>' : '<span class="pill ok">활동 중</span>'}</h2>
    <div style="display:flex;gap:8px"><a class="btn" href="#/admin/board">공지 쓰기</a>${t.status === 'pending' ? '' : `<button class="btn" data-tpause="${t.id}">${t.status === 'paused' ? '활동 다시 시작' : '활동 멈추기'}</button>`}</div></div>
   <div class="stats" style="grid-template-columns:repeat(4,1fr)"><div class="stat"><b>${conf.length}</b><span>확정된 반</span></div><div class="stat"><b>${mine.filter((c) => c.status === 'open').length}</b><span>모집 중인 반</span></div><div class="stat"><b>${conf.reduce((x, c) => x + c.kids.length, 0)}</b><span>맡은 아이</span></div><div class="stat"><b>${won(pay)}</b><span>3월 선생님 몫</span></div></div>
   <div class="grid2"><div>
    <div class="card" style="margin-bottom:16px"><h3>정보</h3><dl class="kv">
     <dt>휴대폰</dt><dd>010-••••-${String(1000 + id.charCodeAt(1) * 37).slice(-4)} <span class="muted" style="font-size:12px">(GP만 봐요 · 학부모에게는 안 보여요)</span></dd>
     <dt>과목</dt><dd>${esc((t.subj || []).join(' · ') || '-')}</dd><dt>나이</dt><dd>${esc(t.ages)}</dd><dt>동네</dt><dd>${esc(t.dongs)}</dd><dt>가능한 시간</dt><dd>${esc(t.times)}</dd><dt>경력</dt><dd>${esc(t.exp)}${t.cert ? ' · ' + esc(t.cert) : ''}</dd></dl>
     <form id="tProgF" data-tid="${t.id}" style="margin-top:10px"><div class="ticks pg"><span class="muted" style="font-size:12px;width:100%">맡은 프로그램</span>${['lgr', 'pbl', 'fm', 'rd'].map((p) => `<label><input type="checkbox" name="pg" value="${p}" ${t.progs.includes(p) ? 'checked' : ''}><i>${PROGS[p].name}</i></label>`).join('')}</div><button class="btn s" style="margin-top:6px">프로그램 저장</button></form></div>
    <div class="card"><h3>등록 확인</h3>${STEPS.map(([k, n]) => `<div class="st done">${t.steps[k] || t.status !== 'pending' ? '✓' : '○'} ${n} <span>${esc(t.steps[k] || (t.status !== 'pending' ? '승인 전 확인 완료' : ''))}</span></div>`).join('')}
     <p class="muted" style="font-size:12px;margin:8px 0 0">범죄경력 조회는 1년마다 다시 해요.</p></div>
   </div><div>
    <div class="card" style="margin-bottom:16px"><h3>맡은 반</h3><table><tr><th>반</th><th>동네</th><th>요일·시간</th><th>인원</th><th>한 달 수업료</th><th>선생님 몫</th></tr>
     ${mine.map((c) => { const x = tPay(c); return `<tr><td>${prog(c.prog)} <a href="#/admin/class/${c.id}">${esc(c.name)}</a> ${stPill(c)}</td><td>${esc(c.dong)}</td><td>${c.day} ${c.time}</td><td>${c.kids.length}/${c.max}</td><td>${c.status === 'confirmed' ? x.m.toLocaleString() : '-'}</td><td>${c.status === 'confirmed' ? '<b>' + x.mine.toLocaleString() + '</b>' : '-'}</td></tr>`; }).join('') || '<tr><td class="muted">맡은 반이 없어요</td></tr>'}</table></div>
    <div class="card" style="margin-bottom:16px"><h3>수업 기록</h3>${lessons.map(({ c, l }) => `<div class="list-row"><div><b>${esc(c.name)}</b> · ${esc(l.date)} · 출석 ${l.att.length}/${c.kids.length}<br><span class="muted">"${esc(l.note)}"</span></div></div>`).join('') || `<p class="muted" style="margin:0">아직 수업 기록이 없어요.${mine.some((c) => c.departed) ? ' 오늘 출발 알림: ' + mine.filter((c) => c.departed).map((c) => esc(c.name) + ' ' + esc(c.departed)).join(', ') : ''}</p>`}</div>
    <div class="card"><h3>오늘 보호자 알림</h3>${notes.map(({ c, m }) => `<div class="list-row"><div><b>${esc(c.name)}</b> ${esc(nm(kid(m.kid).name))} · ${m.kind === 'absent' ? '오늘 결석' : '10분 늦어요'}</div><span class="muted">${esc(m.at)}</span></div>`).join('') || '<p class="muted" style="margin:0">없어요</p>'}</div>
   </div></div>`;
}
// 11 Dec: 학부모·아이 for hundreds or thousands of families — area (동) → status tabs → search → filters → group by → pages
const FST = { active: ['수업 중', 'ok'], unpaid: ['입금 대기', 'wait'], forming: ['반 모집 중', 'blue'], waiting: ['신청만 · 반 없음', 'wait'], paused: ['쉬는 중', 'grey'] };
const FL = { dong: '', tab: 'todo', q: '', prog: '', age: '', host: false, group: '', page: 1, sort: '' };
function famInfo(f) {
  const chatWait = waiting().includes(f.id);
  if (f.gen) return { state: f.v.state, progs: [f.v.prog], cls: f.v.cls ? [f.v.cls] : [], chatWait, clsIds: [] };
  const ids = f.kids.map((k) => k.id), cs = db.classes.filter((c) => c.status !== 'cancel' && c.kids.some((k) => ids.includes(k)));
  const conf = cs.filter((c) => c.status === 'confirmed'), req = db.requests.filter((r) => r.fam === f.id && r.status === 'new');
  const state = conf.length ? (f.paid ? 'active' : 'unpaid') : cs.length ? 'forming' : req.length ? 'waiting' : 'paused';
  return { state, progs: [...new Set([...cs.map((c) => c.prog), ...req.map((r) => r.prog)])], cls: cs.map((c) => c.name), clsIds: cs.map((c) => c.id), chatWait };
}
const isTodo = (i) => i.state === 'unpaid' || i.state === 'waiting' || i.chatWait;
function famRows() {
  const qq = FL.q.trim().toLowerCase();
  return db.families.map((f) => ({ f, i: famInfo(f) })).filter(({ f, i }) =>
    (!FL.dong || f.dong === FL.dong) && (!FL.prog || i.progs.includes(FL.prog)) && (!FL.age || f.kids.some((k) => k.age === FL.age)) && (!FL.host || f.host) &&
    (!qq || f.parent.toLowerCase().includes(qq) || f.kids.some((k) => k.name.includes(qq)) || f.phone.replace(/\D/g, '').endsWith(qq.replace(/\D/g, '') || '#')));
}
function aFamilies() {
  return `<div class="top"><h2>학부모·아이</h2><span class="muted">${IN_AREA && AREA.length ? esc(AREA.map((a) => a.replace('서울특별시 ', '')).join(' · ')) + ' · ' : ''}가정 ${db.families.length}곳 · 전화번호는 GP만 봐요 · 열람 기록 남음</span></div>
   <div class="card fam-tools"><input id="famQ" class="fam-q" placeholder="🔍 보호자·아이 이름, 휴대폰 뒤 4자리" value="${esc(FL.q)}" autocomplete="off"><div id="famBox">${famBox()}</div></div>`;
}
function famBox() {
  const base = famRows(), cnt = (fn) => base.filter(fn).length;
  const dongs = Object.entries(db.families.reduce((m, f) => ((m[f.dong] = (m[f.dong] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);
  const TABS = [['todo', '할 일', ({ i }) => isTodo(i)], ['all', '전체', () => true], ...Object.keys(FST).map((k) => [k, FST[k][0], ({ i }) => i.state === k])];
  const tabFn = (TABS.find((t) => t[0] === FL.tab) || TABS[1])[2];
  let rows = base.filter(tabFn);
  const SORT = { parent: (x) => x.f.parent, dong: (x) => x.f.dong, kid: (x) => x.f.kids[0].name, state: (x) => Object.keys(FST).indexOf(x.i.state) };
  if (FL.sort && SORT[FL.sort]) rows = rows.slice().sort((a, b) => { const p = SORT[FL.sort](a), q = SORT[FL.sort](b); return p > q ? 1 : p < q ? -1 : 0; });
  const per = 50, pages = Math.max(1, Math.ceil(rows.length / per)); FL.page = Math.min(FL.page, pages);
  const th = (k, t) => `<th${k ? ` class="sortable ${FL.sort === k ? 'on' : ''}" data-fsort="${k}"` : ''}>${t}${k ? ' ↕' : ''}</th>`;
  const head = `<tr>${th('parent', '보호자')}${th('dong', '동네')}${th('kid', '아이')}<th>프로그램 · 반</th>${th('state', '상태')}<th>휴대폰</th><th>호스트</th></tr>`;
  const row = ({ f, i }) => `<tr class="frow" data-fam="${f.id}"><td><a href="#/admin/family/${f.id}"><b>${esc(f.parent)}</b></a>${i.chatWait ? ' <span class="pill wait">채팅 답 필요</span>' : ''}</td><td>${esc(f.dong)}</td><td>${f.kids.map((k) => esc(k.name) + ' · ' + esc(k.age)).join(', ')}</td>
    <td>${i.progs.map(prog).join(' ')} ${i.cls.map(esc).join(', ') || '<span class="muted">반 없음</span>'}</td><td><span class="pill ${FST[i.state][1]}">${FST[i.state][0]}</span></td><td>${esc(f.phone.replace(/-(\d{4})$/, '-••••'))}</td><td>${f.host ? '가능' : ''}</td></tr>`;
  const table = (list) => `<table class="ftab">${head}${list.map(row).join('')}</table>`;
  let body;
  if (!rows.length) body = '<p class="muted" style="margin:14px 0">맞는 가정이 없어요. 필터를 바꿔 보세요.</p>';
  else if (FL.group) {
    const key = { dong: (x) => [x.f.dong], cls: (x) => (x.i.cls.length ? x.i.cls : ['반 없음']), prog: (x) => (x.i.progs.length ? x.i.progs.map((p) => PROGS[p].name) : ['프로그램 없음']) }[FL.group];
    const g = {}; rows.forEach((x) => key(x).forEach((k) => (g[k] = g[k] || []).push(x)));
    body = Object.entries(g).sort((a, b) => b[1].length - a[1].length).map(([k, list], n) => `<details class="fgroup" ${n < 2 ? 'open' : ''}><summary><b>${esc(k)}</b> <span class="muted">${list.length}곳</span>${list.some((x) => isTodo(x.i)) ? ` <span class="pill wait">할 일 ${list.filter((x) => isTodo(x.i)).length}</span>` : ''}</summary>${table(list)}</details>`).join('');
  } else body = table(rows.slice((FL.page - 1) * per, FL.page * per)) + (pages > 1 ? `<div class="pager">${Array.from({ length: pages }, (_, n) => `<button class="${n + 1 === FL.page ? 'on' : ''}" data-fpage="${n + 1}">${n + 1}</button>`).join('')}<span class="muted">${(FL.page - 1) * per + 1}–${Math.min(FL.page * per, rows.length)} / ${rows.length}</span></div>` : '');
  return `<div class="chips fdong"><button class="${!FL.dong ? 'on' : ''}" data-fdong="">전체 동 ${db.families.length}</button>${dongs.slice(0, 9).map(([d, n]) => `<button class="${FL.dong === d ? 'on' : ''}" data-fdong="${d}">${d} ${n}</button>`).join('')}
     <select data-fdongsel aria-label="다른 동"><option value="">다른 동 ▾</option>${dongs.slice(9).map(([d, n]) => `<option value="${d}" ${FL.dong === d ? 'selected' : ''}>${d} ${n}</option>`).join('')}</select></div>
    <div class="ftabs">${TABS.map(([k, t, fn]) => `<button class="${FL.tab === k ? 'on' : ''} ${k === 'todo' ? 'todo' : ''}" data-ftab="${k}">${t} <b>${cnt(fn)}</b></button>`).join('')}</div>
    <div class="ffilters"><select data-ff="prog"><option value="">프로그램 전체</option>${['lgr', 'fm', 'pbl', 'rd'].map((p) => `<option value="${p}" ${FL.prog === p ? 'selected' : ''}>${PROGS[p].name}</option>`).join('')}</select>
     <select data-ff="age"><option value="">나이 전체</option>${AGES.map((a) => `<option ${FL.age === a ? 'selected' : ''}>${a}</option>`).join('')}</select>
     <label class="chk" style="display:inline-flex"><input type="checkbox" data-ff="host" ${FL.host ? 'checked' : ''}> 호스트 가능만</label>
     <span class="fsep"></span><span class="muted" style="font-size:12.5px">묶어 보기</span><select data-ff="group"><option value="">묶지 않음</option><option value="dong" ${FL.group === 'dong' ? 'selected' : ''}>동네별</option><option value="cls" ${FL.group === 'cls' ? 'selected' : ''}>반별</option><option value="prog" ${FL.group === 'prog' ? 'selected' : ''}>프로그램별</option></select>
     <button class="btn s" data-fcsv style="margin-left:auto">엑셀로 내려받기 (${rows.length})</button></div>
    ${FL.tab === 'todo' ? '<p class="muted" style="font-size:12.5px;margin:0 0 6px">할 일 = 입금 대기 · 반 없이 기다리는 가정 · 답을 기다리는 GP 채팅</p>' : ''}
    ${body}`;
}
function bindFam() {
  const box = $('#famBox'); if (!box) return;
  const redraw = () => { box.innerHTML = famBox(); bindFam(); };
  box.querySelectorAll('[data-fdong]').forEach((b) => (b.onclick = () => { FL.dong = b.dataset.fdong; FL.page = 1; redraw(); }));
  const ds = box.querySelector('[data-fdongsel]'); if (ds) ds.onchange = () => { FL.dong = ds.value; FL.page = 1; redraw(); };
  box.querySelectorAll('[data-ftab]').forEach((b) => (b.onclick = () => { FL.tab = b.dataset.ftab; FL.page = 1; redraw(); }));
  box.querySelectorAll('[data-ff]').forEach((el) => (el.onchange = () => { FL[el.dataset.ff] = el.type === 'checkbox' ? el.checked : el.value; FL.page = 1; redraw(); }));
  box.querySelectorAll('[data-fsort]').forEach((th) => (th.onclick = () => { FL.sort = FL.sort === th.dataset.fsort ? '' : th.dataset.fsort; redraw(); }));
  box.querySelectorAll('[data-fpage]').forEach((b) => (b.onclick = () => { FL.page = +b.dataset.fpage; redraw(); box.scrollIntoView({ block: 'start' }); }));
  box.querySelectorAll('tr.frow').forEach((tr) => (tr.onclick = (e) => { if (!e.target.closest('a')) location.hash = '#/admin/family/' + tr.dataset.fam; }));
  const csv = box.querySelector('[data-fcsv]');
  if (csv) csv.onclick = () => {
    if (!confirm('개인정보가 들어 있는 파일이에요. 내려받으면 누가 언제 받았는지 기록돼요. 내려받을까요? (시안: 전화번호는 가려져요)')) return;
    const rows = famRows().filter((x) => FL.tab === 'all' || (FL.tab === 'todo' ? isTodo(x.i) : x.i.state === FL.tab));
    const text = '\ufeff보호자,동네,아이,프로그램,반,상태,휴대폰\n' + rows.map(({ f, i }) => [f.parent, f.dong, f.kids.map((k) => k.name + ' ' + k.age).join(' / '), i.progs.map((p) => PROGS[p].name).join(' / '), i.cls.join(' / '), FST[i.state][0], f.phone.replace(/-(\d{4})$/, '-****')].map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = 'GP FRIENDS 학부모 ' + (FL.dong || '전체') + '.csv'; a.click();
  };
}
// one family, everything in one place
function aFamily(id) {
  const f = fam(id); if (!f) return '<p class="muted">가정을 찾을 수 없어요</p>';
  const i = famInfo(f), cs = i.clsIds.map(cls), reqs = db.requests.filter((r) => r.fam === f.id);
  return `<a class="back" href="#/admin/families">← 학부모·아이</a>
   <div class="top"><h2>${esc(f.parent)} <span class="pill ${FST[i.state][1]}">${FST[i.state][0]}</span> ${i.chatWait ? '<span class="pill wait">채팅 답 필요</span>' : ''}</h2><a class="btn" href="#/admin/chat/${f.id}">GP 채팅 열기</a></div>
   <div class="grid2"><div>
    <div class="card" style="margin-bottom:16px"><h3>가정 정보</h3><dl class="kv"><dt>동네</dt><dd>${esc(f.dong)}</dd>
     <dt>휴대폰</dt><dd id="famPh">${esc(f.phone.replace(/-(\d{4})$/, '-••••'))} <button class="btn s" data-phone="${f.id}">보기</button> <span class="muted" style="font-size:12px">누르면 열람 기록에 남아요</span></dd>
     <dt>호스트</dt><dd>${f.host ? '우리 집에서 수업 가능' : '-'}</dd><dt>가입</dt><dd>${esc(f.joined || '2월')}</dd></dl></div>
    <div class="card"><h3>아이</h3><table><tr><th>이름</th><th>나이</th></tr>${f.kids.map((k) => `<tr><td>${esc(k.name)}</td><td>${esc(k.age)}</td></tr>`).join('')}</table></div>
   </div><div>
    <div class="card" style="margin-bottom:16px"><h3>반 · 입금</h3>${f.gen ? (i.cls.length ? `<div class="list-row"><div>${i.progs.map(prog).join(' ')} <b>${esc(i.cls[0])}</b></div><span class="pill ${FST[i.state][1]}">${FST[i.state][0]}</span></div>` : '<p class="muted" style="margin:0">반 없음</p>')
      : cs.map((c) => `<div class="list-row"><div>${prog(c.prog)} <a href="#/admin/class/${c.id}"><b>${esc(c.name)}</b></a> · ${c.day} ${c.time} · ${esc((teacher(c.teacher) || {}).name || '')} 선생님</div>${c.status === 'confirmed' ? (f.paid ? '<span class="pill ok">입금 완료</span>' : `<button class="btn s" data-paid="${f.id}|${c.id}">입금 확인</button>`) : stPill(c)}</div>`).join('') || '<p class="muted" style="margin:0">반 없음</p>'}
     ${reqs.map((r) => `<div class="list-row"><div>${prog(r.prog)} ${r.type === 'wish' ? '희망 등록' : '신청'} · ${esc(r.when || '')} <span class="muted">${esc(r.at)}</span></div><span class="pill ${r.status === 'new' ? 'wait' : 'grey'}">${r.status === 'new' ? 'GP 확인 중' : '처리됨'}</span></div>`).join('')}</div>
    <div class="card"><h3>GP 채팅</h3>${gpChatBox(f.id, 'gp')}</div>
   </div></div>`;
}
const waiting = () => Object.keys(db.gpchat).filter((fid) => { const m = db.gpchat[fid].slice(-1)[0]; return m && m.by !== 'gp'; });
function aChats(sel) {
  // GP 채팅: one 1:1 chat per family (no teacher–parent chat). Waiting ones first.
  const ids = Object.keys(db.gpchat).sort((x, y) => (waiting().includes(y) ? 1 : 0) - (waiting().includes(x) ? 1 : 0));
  const fid = sel || ids[0];
  const f = fid && fam(fid);
  const kidsCls = f ? f.kids.map((k) => { const c = db.classes.find((x) => x.kids.includes(k.id)); return `${esc(k.name)}${c ? ' · ' + esc(c.name) : ''}`; }).join(', ') : '';
  return `<div class="top"><h2>GP 채팅</h2><span class="muted">가정마다 GP와 1:1 · 보호자와 선생님은 직접 채팅하지 않아요 · 모두 저장돼요</span></div>
   <div class="grid2" style="grid-template-columns:280px 1fr">
    <div class="card" style="padding:8px">${ids.map((id) => { const x = fam(id), m = db.gpchat[id].slice(-1)[0], w = waiting().includes(id); return `<a class="crow ${id === fid ? 'on' : ''}" href="#/admin/chat/${id}">${w ? '<span class="pill wait">답 필요</span> ' : ''}<b>${esc(x.parent)}</b> <span class="muted" style="display:inline;font-size:12px">${esc(x.dong)}</span><span>${m ? esc(m.text) : ''}</span></a>`; }).join('')}</div>
    <div class="card">${f ? `<h3>${esc(f.parent)} · ${esc(f.dong)}</h3><p class="muted" style="margin:-4px 0 10px;font-size:12.5px">${kidsCls}</p>${gpChatBox(fid, 'gp')}` : '<p class="muted">채팅이 없어요</p>'}</div>
   </div>`;
}
function aBoard() {
  return `<div class="top"><h2>공지사항</h2><span class="muted">GP만 올려요 · 댓글 없음 · 선생님/학부모 화면의 [공지]에 보여요</span></div>
   <div class="grid2" style="grid-template-columns:360px 1fr">
    <form class="card" id="boardF"><h3>새 공지 쓰기</h3>
     <label class="fld"><span>누구에게</span><select name="to"><option value="teachers">선생님</option><option value="parents">학부모</option><option value="all">모두</option></select></label>
     <label class="fld"><span>제목</span><input name="title" placeholder="예: 3월 수업 시간 변경 안내"></label>
     <label class="fld"><span>내용</span><textarea name="body" rows="5" placeholder="수업 시간 변경, 휴무, 점검 같은 운영 안내만 써요"></textarea></label>
     <label class="chk"><input type="checkbox" name="pin"> 맨 위에 고정 (필독)</label>
     <label class="chk"><input type="checkbox" name="kk" checked> 알림톡으로도 알리기 (N-01 운영 안내)</label>
     <div class="err" id="err"></div><button class="btn p" type="submit">올리기</button></form>
    <div class="card"><h3>올린 공지 ${db.board.length}개</h3>
     <table><tr><th>대상</th><th>제목</th><th>날짜</th><th></th></tr>${db.board.map((b) => `<tr><td><span class="pill ${b.to === 'teachers' ? 'blue' : b.to === 'parents' ? 'ok' : 'wait'}">${BOARD_TO[b.to]}</span></td><td>${b.pin ? '📌 ' : ''}<b>${esc(b.title)}</b><div class="muted" style="font-size:12px">${esc(b.body)}</div></td><td style="white-space:nowrap">${esc(b.at)}</td><td><button class="btn s" data-unboard="${b.id}">내리기</button></td></tr>`).join('')}</table></div>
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
  if (!fd.get('parent') || !fd.get('phone') || !fd.get('kid')) return L('보호자 이름, 휴대폰, 아이 이름을 적어 주세요.', 'Please fill in your name, mobile and your child’s name.');
  if (!fd.get('a1') || !fd.get('a2')) return L('필수 동의 두 가지에 체크해 주세요.', 'Please tick both required agreements.');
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
  (db.gpchat[k.fam.id] = db.gpchat[k.fam.id] || []).push({ by: 'gp', at: '방금', text: `${k.name}가 ${c.name}에 들어갔어요. 지금 ${c.kids.length}/${c.max}명이에요.` });
  save();
}
function bind(parts) {
  document.querySelectorAll('[data-sso]').forEach((b) => (b.onclick = () => { db.me.sso = true; save(); render(); }));
  document.querySelectorAll('[data-dong]').forEach((b) => (b.onclick = () => { db.me.dong = b.dataset.dong; save(); location.hash = '#/p'; render(); }));
  document.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { location.hash = b.dataset.go; }));
  const ch = $('#chat'); if (ch) ch.scrollTop = ch.scrollHeight;
  const gpcF = $('#gpcF');
  if (gpcF) gpcF.onsubmit = (e) => { e.preventDefault(); const t = gpcF.t.value.trim(); if (!t) return; (db.gpchat[gpcF.dataset.fid] = db.gpchat[gpcF.dataset.fid] || []).push({ by: gpcF.dataset.me, text: t, at: '오늘 ' + now() }); save(); render(); };
  document.querySelectorAll('[data-quick]').forEach((b) => (b.onclick = () => {
    const f = fam(db.me.parent), k = b.dataset.quick, cid = ($('#qCls') || {}).value, c = cid && cls(cid);
    const kd = c ? f.kids.find((x) => c.kids.includes(x.id)) : f.kids[0];
    const text = (QUICK.find((q) => q[0] === k) || [])[1] + (c ? ` (${tx(c.name)}${kd ? ', ' + nm(kd.name) : ''})` : '');
    (db.gpchat[f.id] = db.gpchat[f.id] || []).push({ by: f.id, kind: k, cls: cid || null, kid: kd ? kd.id : null, text, at: '오늘 ' + now() });
    if ((k === 'absent' || k === 'late') && c) db.gpchat[f.id].push({ by: 'gp', at: '오늘 ' + now(), text: L(`알려 주셔서 고마워요. ${teacher(c.teacher).name} 선생님께 전했어요.`, `Thanks for letting us know. We’ve told Teacher ${teacher(c.teacher).name}.`) });
    save(); render();
  }));
  const applyF = $('#applyF');
  if (applyF) applyF.onsubmit = (e) => {
    e.preventDefault(); const fd = new FormData(applyF), f = readParentForm(fd);
    if (typeof f === 'string') { $('#err').textContent = f; return; }
    const c = cls(parts[2]);
    db.requests.unshift({ id: nid('r'), type: 'class', fam: f.id, kid: f.kids[0].id, prog: c.prog, cls: c.id, at: '방금', status: 'new', host: !!fd.get('host') });
    notify(f.parent, '신청 접수', L(`[GP FRIENDS] ${f.parent}님, ${f.kids[0].name} 신청이 접수되었습니다.\n반: ${c.name} (${c.dong}, ${c.day} ${c.time})\n지금 ${c.kids.length}/${c.max}명이며, GP가 확인하고 알려드릴게요.`, `[GP FRIENDS] Hello ${f.parent}, we have received ${f.kids[0].name}'s sign-up.\nClass: ${tx(c.name)} (${tx(c.dong)}, ${dy(c.day)} ${c.time})\n${c.kids.length}/${c.max} children so far. GP will check and let you know.`));
    location.hash = '#/p/mine';
  };
  const wishF = $('#wishF');
  if (wishF) wishF.onsubmit = (e) => {
    e.preventDefault(); const fd = new FormData(wishF), f = readParentForm(fd);
    if (typeof f === 'string') { $('#err').textContent = f; return; }
    db.requests.unshift({ id: nid('r'), type: 'wish', fam: f.id, kid: f.kids[0].id, prog: fd.get('prog'), when: fd.get('when') || '상관없음', size: fd.get('size'), host: !!fd.get('host'), at: '방금', status: 'new', place: fd.get('prog') === 'gppis' ? 'video' : 'home' });
    notify(f.parent, '희망 접수', L(`[GP FRIENDS] ${f.parent}님, ${PROGS[fd.get('prog')].name} 희망 수업이 등록되었습니다.\n같은 동네 친구가 모이면 GP가 새 반을 열고 알려드릴게요.`, `[GP FRIENDS] Hello ${f.parent}, your request for ${PROGS[fd.get('prog')].name} is in.\nWhen enough children nearby ask, GP opens a class and tells you.`));
    location.hash = '#/p/mine';
  };
  document.querySelectorAll('[data-tpc]').forEach((b) => (b.onclick = (e) => { e.preventDefault(); db.me.tpc = b.dataset.tpc === '1'; save(); render(); window.scrollTo(0, 0); }));
  document.querySelectorAll('[data-depart]').forEach((b) => (b.onclick = () => {
    const c = cls(b.dataset.depart); c.departed = now();
    const t = teacher(c.teacher);
    c.kids.forEach((k) => notify(kid(k).fam.parent, '선생님 출발', L(`[GP FRIENDS] ${t.name} 선생님이 출발했어요.\n약 20분 뒤 도착 예정입니다.`, `[GP FRIENDS] Teacher ${t.name} is on the way.\nArriving in about 20 minutes.`)));
    save(); render();
  }));
  const endF = $('#endF');
  if (endF) endF.onsubmit = (e) => {
    e.preventDefault(); const fd = new FormData(endF), c = cls(endF.dataset.cid);
    c.lessons.push({ date: '오늘', att: fd.getAll('att'), note: fd.get('note'), today: true });
    c.kids.forEach((k) => notify(kid(k).fam.parent, '수업 끝', L(`[GP FRIENDS] 오늘 ${c.name} 수업이 끝났어요.\n${fd.getAll('att').includes(k) ? '출석했어요.' : '오늘은 결석이었어요.'}\n선생님 한마디: "${fd.get('note')}"`, `[GP FRIENDS] Today's ${tx(c.name)} lesson has finished.\n${fd.getAll('att').includes(k) ? 'Attended.' : 'Absent today.'}\nTeacher's note: "${fd.get('note')}"`)));
    save(); location.hash = '#/t';
  };
  const tF = $('#tF');
  if (tF) {
    const vs = $('#visaSel'); const upd = () => { $('#e2').textContent = vs.value === 'E-2' ? L('E-2 비자는 근무처 외 수업이 안 돼서 가정 방문 수업은 맡을 수 없어요.', 'An E-2 visa does not allow teaching outside your employer, so home lessons are not possible.') : ''; }; vs.onchange = upd;
    tF.onsubmit = (e) => {
      e.preventDefault(); const fd = new FormData(tF);
      if (!fd.get('name') || !fd.get('phone')) { $('#err').textContent = L('이름과 휴대폰을 적어 주세요.', 'Please fill in your name and mobile.'); return; }
      if (!fd.getAll('subj').length || !fd.getAll('age').length) { $('#err').textContent = L('가르칠 수 있는 과목과 나이를 하나 이상 골라 주세요.', 'Please pick at least one subject and one age group.'); return; }
      if (!fd.get('a1') || !fd.get('a2')) { $('#err').textContent = L('필수 동의 두 가지에 체크해 주세요.', 'Please tick both required agreements.'); return; }
      const id = nid('t');
      db.teachers.push({ id, name: fd.get('name'), visa: fd.get('visa'), home: fd.get('visa') !== 'E-2', subj: fd.getAll('subj'), progs: [], ages: fd.getAll('age').join(', '), dongs: fd.get('dongs') || '송파구', times: fd.get('times') || '협의', exp: fd.get('exp') || '-', status: 'pending', steps: { apply: '방금' } });
      notify(fd.get('name') + L(' 선생님', ''), '지원 접수', L(`[GP FRIENDS] ${fd.get('name')} 선생님, 지원서가 접수되었습니다.\n면접 일정은 GP가 연락드릴게요.`, `[GP FRIENDS] Hello ${fd.get('name')}, we have received your application.\nGP will contact you about the interview.`));
      $('#app').innerHTML = phone(L('지원 완료', 'Application sent'), `<div class="lesson" style="text-align:center;padding:30px 14px"><div style="font-size:40px">✉️</div><b>${L('지원서가 접수되었어요', 'We have your application')}</b><p class="muted" style="font-size:13px">${L('GP가 서류 확인 후 면접 일정을 알려드려요.<br>관리자 → 선생님 메뉴에서 이 지원서를 볼 수 있어요.', 'GP checks your documents and then tells you the interview date.<br>(Sample: you can see it under Admin → Teachers.)')}</p>${EMBED ? '' : `<a class="btn p" href="#/admin/teachers">${L('관리자 화면에서 보기', 'See it in Admin')}</a>`}</div>`, null, '#/');
      kpanel();
    };
  }
  const boardF = $('#boardF');
  if (boardF) boardF.onsubmit = (e) => {
    e.preventDefault(); const fd = new FormData(boardF), title = (fd.get('title') || '').trim(), body = (fd.get('body') || '').trim();
    if (!title || !body) { $('#err').textContent = '제목과 내용을 적어 주세요.'; return; }
    const to = fd.get('to');
    db.board.unshift({ id: nid('b'), to, pin: !!fd.get('pin'), at: '오늘', title, body });
    if (fd.get('kk')) notify(to === 'teachers' ? 'GP FRIENDS 선생님 전체' : to === 'parents' ? 'GP FRIENDS 학부모 전체' : 'GP FRIENDS 선생님·학부모 전체', '공지', `[GP FRIENDS] ${title} 안내드려요.\n${body}`);
    save(); render();
  };
  document.querySelectorAll('[data-unboard]').forEach((b) => (b.onclick = () => { db.board = db.board.filter((x) => x.id !== b.dataset.unboard); save(); render(); }));
  document.querySelectorAll('[data-tpause]').forEach((b) => (b.onclick = () => { const t = teacher(b.dataset.tpause); t.status = t.status === 'paused' ? 'active' : 'paused'; save(); render(); }));
  const tProgF = $('#tProgF');
  if (tProgF) tProgF.onsubmit = (e) => { e.preventDefault(); teacher(tProgF.dataset.tid).progs = [...tProgF.querySelectorAll('input[name=pg]:checked')].map((x) => x.value); save(); render(); };
  bindFam();
  const fq = $('#famQ');
  if (fq) fq.oninput = () => { clearTimeout(fq.t); fq.t = setTimeout(() => { FL.q = fq.value; FL.page = 1; $('#famBox').innerHTML = famBox(); bindFam(); }, 200); };
  document.querySelectorAll('[data-phone]').forEach((b) => (b.onclick = () => { if (!confirm('전화번호를 볼까요? 누가 언제 봤는지 기록돼요.')) return; $('#famPh').textContent = fam(b.dataset.phone).phone + ' · 열람 기록 남음'; }));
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
    c.kids.forEach((k) => { const x = kid(k); (db.gpchat[x.fam.id] = db.gpchat[x.fam.id] || []).push({ by: 'gp', at: '방금', text: `🎉 ${c.name}이 확정되었어요! 첫 수업은 ${dateKo(c.start)} ${c.time}입니다.` }); });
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

    save(); location.hash = '#/admin/class/' + c.id;
  };
}

render();
})();
