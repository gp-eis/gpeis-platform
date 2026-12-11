/* Pretend back end for the platform sample.
   Everything lives in this browser's localStorage ("gpdemo.db"). Each call waits a moment like a real server.
   The real version would be Supabase (accounts + database) and the payment company; the shape of the calls stays similar. */
(function () {
  const KEY = 'gpdemo.db';
  // 11 Dec: the 관리자 site (admin.html) keeps its log-in until 로그아웃, even when the tab is closed and opened again;
  // the customer site keeps one log-in per tab, so a parent tab and a teacher tab can sit side by side.
  const ADMIN_SITE = /admin\.html$/.test(location.pathname);
  const SESSION = ADMIN_SITE ? 'gpdemo.adminSession' : 'gpdemo.session', STORE = ADMIN_SITE ? localStorage : sessionStorage;
  const wait = (ms = 350) => new Promise(r => setTimeout(r, ms));
  const today = () => '2027-03-15'; // the sample pretends it is mid-March 2027, just after launch
  const plusMonth = d => { const x = new Date(d); x.setMonth(x.getMonth() + 1); return x.toISOString().slice(0, 10); };

  const PRODUCTS = [
    { id: 'library', name: 'GB Magic Library', ko: '매직 라이브러리', price: 80000, color: 'gb',
      line: '144권의 책에서 시작하는 읽기·탐구·영어 글쓰기. 책 속에서 질문을 찾고, 생각을 나만의 글로.', unit: '권', total: 12,
      lineEn: 'Reading, exploring and writing in English, starting from 144 books. Find questions in books and put your own thoughts into words.', unitEn: ' books' },
    { id: 'math', name: 'Fresh Math', ko: '프레시 매스', price: 50000, color: 'math',
      line: '숲에서 발견하는 수학, 놀이로 키우는 사고력. 자연물을 세고 비교하고 분류하며 수학을 경험해요.', unit: '트레일', total: 4,
      lineEn: 'Maths found in the forest, thinking grown through play: count, compare and sort things from nature.', unitEn: ' trails' },
    { id: 'phonics', name: 'Let’s Go Readers', ko: '렛츠 고 리더스', price: 50000, color: 'phonics',
      line: 'Reading Phonics가 함께 들어 있는 읽기 프로그램이에요.', unit: '활동', total: 8,
      lineEn: 'A reading programme that includes Reading Phonics. Details are being prepared.', unitEn: ' activities' }
  ];
  // 24 Nov 2026: what a family actually buys. GPFIS is one subscription that opens three programmes.
  const PBL = { id: 'pbl', name: 'Start PBL', ko: '스타트 PBL', price: 50000, color: 'pbl', line: '', unit: '미션', total: 12, lineEn: '', unitEn: ' missions' };
  const PLANS = [
    { id: 'gpfis', name: 'GPFIS', ko: '창의사교력 프로그램', en: 'Creative social-thinking programme', price: 50000, parts: ['pbl', 'phonics', 'math'] },
    { id: 'library', name: 'GB Magic Library', ko: '독서 프로그램', en: 'Reading programme', price: 80000, parts: ['library'] }
  ];
  const planOf = id => PLANS.find(pl => pl.id === id || pl.parts.includes(id));
  const BUNDLE = 99000;   // example only: the three subscribable programmes cost 120,000 separately (example only)

  function seed() {
    const t = today();
    // 해바라기반 12, 별님반 14, 무지개반 10 = 36 seats used (9 Dec: every class has its children, for the 원장 check list)
    const kids = ['서연', '도윤', '하은', '지호', '민준', '수아', '예준', '지우', '서준', '하린', '시우', '유나',
      '주원', '아린', '건우', '소율', '은우', '채원', '지안', '로아', '선우', '다인', '이준', '서아', '태오', '나은',
      '하람', '윤서', '시온', '라희', '도현', '예린', '준서', '가온', '우진', '하율'];
    const faces = ['penny', 'syd', 'ria', 'don', 'gerry', 'wanda', 'coover', 'coover-beekeeper'];
    const pics = ['🍎', '⭐', '🐱', '🚗', '🌈', '🐟', '🌻', '🎈', '🐻'];
    const rnd = (i, n) => (i * 7 + n * 3) % (n + 1);
    let s;
    const students = kids.map((name, i) => ({
      id: 's' + i, name, face: faces[i % faces.length], classId: i < 12 ? 'c1' : i < 26 ? 'c2' : 'c3',
      // 등록: this month (now) and next month (next: done | wait). Two children are deliberately wrong for the check list.
      reg: { now: i !== 17, next: [3, 9, 20, 30].includes(i) ? 'wait' : 'done' },
      // this month's stamps (one per open programme): three children are missing one
      miss: i === 5 ? ['math'] : i === 15 ? ['phonics'] : i === 28 ? ['library'] : [],
      picPass: [pics[i % 9], pics[(i + 3) % 9], pics[(i + 5) % 9]],
      progress: { library: rnd(i, 12), math: rnd(i + 1, 4), phonics: rnd(i + 2, 8) },
      lastPlayed: i % 5 === 3 ? '2주 전' : (i % 3 === 0 ? '오늘' : (i % 3 === 1 ? '어제' : '3일 전'))
    }));
    s = {
      version: 14,
      // Other schools, as GP staff see them in the list (only the first school is filled in for the sample).
      otherSchools: [
        { id: 'sch2', name: '별빛 영어학원 (분당)', admin: '한실장', area: '경기도 성남시 분당구', products: ['math', 'phonics'], seats: 30, used: 27, status: '이용 중', paid: '입금 완료', to: '2028-02-29' },
        { id: 'sch3', name: 'GP 송파 지점', admin: '오지점장', area: '서울특별시 송파구', products: ['library', 'math', 'phonics'], seats: 80, used: 0, status: '견적 보냄', paid: '입금 전', to: '-' },
        { id: 'sch4', name: '도토리 어린이집', admin: '윤원장', area: '서울특별시 강동구', products: ['library'], seats: 20, used: 12, status: '무료 체험 (3/31까지)', paid: '-', to: '2027-03-31' }
      ],
      branches: BRANCHES0(),
      // Every time GP staff open a school's or family's details, it is written down here (privacy rule).
      // 교육센터: consultation teachers (to be recruited by GP later) and the areas each one answers for.
      counselors: [
        { id: 'cs1', name: '윤선생님', areas: ['서울특별시 강남구', '서울특별시 서초구', '서울특별시 송파구', '서울특별시 강동구'] },
        { id: 'cs2', name: '한선생님', areas: ['서울특별시 마포구', '서울특별시 서대문구', '서울특별시 은평구', '서울특별시 용산구'] }
      ],
      // Inquiries parents leave on the 교육센터 page. family = the parent's account if they were logged in.
      inquiries: [
        { id: 'Q-0003', at: '2027-03-14', sido: '부산광역시', gu: '해운대구', dong: '우1동', name: '정하늘', contact: '010-0000-3333', method: 'phone', child: '7', products: ['library'],
          text: '초등 1학년인데 GB Magic Library 레벨을 어떻게 고르나요?', status: 'new', counselor: null, family: null },
        { id: 'Q-0002', at: '2027-03-13', sido: '서울특별시', gu: '마포구', dong: '서교동', name: '오민지', contact: 'minji@example.com', method: 'email', child: '4', products: ['phonics', 'math'],
          text: '만 4세 아이가 영어를 처음 시작해요. Let’s Go Readers와 Fresh Math 중 무엇부터 하면 좋을까요?', status: 'new', counselor: 'cs2', family: null },
        { id: 'Q-0001', at: '2027-03-10', sido: '서울특별시', gu: '강남구', dong: '삼성1동', name: '김지민', contact: 'parent@example.com', method: 'site', child: '5', products: ['phonics'],
          text: '둘째가 Let’s Go Readers를 시작하면 첫째와 같은 계정을 써도 되나요?', status: 'answered', counselor: 'cs1', family: 'kim',
          reply: '네, 한 계정에 아이를 4명까지 등록할 수 있어요. 부모님 화면 › 가족 프로필에서 둘째를 추가하신 뒤 Let’s Go Readers를 구독하시면 됩니다.', replyAt: '2027-03-11' }
      ],
      accessLog: [
        { at: '2027-03-10 14:02', who: 'GP 운영자', what: '해바라기 영어유치원 원생 명단 열람', why: '3월 명단 등록 도움' }
      ],
      families: {
        lee: {
          id: 'lee', name: '이수진', email: 'sujin@example.com', login: 'naver',
          children: [{ id: 'k3', name: '지안', face: 'ria', level: 'C', progress: { library: 10, math: 0, phonics: 5 } }],
          subs: {
            library: { status: 'active', since: '2027-03-02', next: '2027-04-02', method: '네이버페이' },
            phonics: { status: 'cancelled', since: '2027-03-02', next: '2027-04-02', method: '신용카드 ****8890' }
          },
          receipts: [
            { date: '2027-03-02', item: 'GB Magic Library 3월', amount: 29000, method: '네이버페이' },
            { date: '2027-03-02', item: 'Let’s Go Readers 3월', amount: 29000, method: '신용카드 ****8890' }
          ],
          coupons: [], consent: { under14: true, marketing: true, date: '2027-02-27' }
        },
        choi: {
          id: 'choi', name: '최민호', email: 'minho@example.com', login: 'google', schoolLink: '해바라기 영어유치원 · 서연',
          children: [{ id: 's0', name: '서연', face: 'penny', level: 'B', progress: { library: 0, math: 0, phonics: 0 }, fromSchool: true }],
          subs: {}, receipts: [], coupons: [], consent: { under14: true, marketing: false, date: '2027-03-08' }
        },
        kim: {
          id: 'kim', name: '김지민', email: 'parent@example.com', login: 'kakao',
          children: [
            { id: 'k1', name: '하준', face: 'gerry', level: 'B', progress: { library: 7, math: 3, phonics: 5, pbl: 6 } },
            { id: 'k2', name: '소율', face: 'penny', level: 'A', progress: { library: 4, math: 1, phonics: 2, pbl: 3 } }
          ],
          subs: {
            library: { status: 'active', since: '2027-03-02', next: plusMonth(t), method: '카카오페이' },
            gpfis: { status: 'active', since: '2027-03-02', next: plusMonth(t), method: '신용카드 ****1234' }
          },
          receipts: [
            { date: '2027-03-02', item: 'GB Magic Library 3월', amount: 80000, method: '카카오페이' },
            { date: '2027-03-02', item: 'GPFIS 3월 (Start PBL · Let’s Go Readers · Fresh Math)', amount: 50000, method: '신용카드 ****1234' }
          ],
          coupons: [
            { id: 'cp1', title: '굿즈 10% 할인', why: '하준 · Fresh Math 3월 숲 수료증', code: 'FM10-7Q2K-9XA', until: '2027-05-31', used: false }
          ],
          consent: { under14: true, marketing: false, date: '2027-02-13' }
        }
      },
      school: {
        id: 'sch1', name: '해바라기 영어유치원', admin: '박원장', area: '서울특별시 송파구',
        licence: { products: ['library', 'math', 'phonics'], seats: 50, used: 36, from: '2027-03-02', to: '2028-02-29', state: 'on' },
        classes: [
          { id: 'c1', name: '해바라기반', teacher: '이선생님', code: 'SUN482', level: 'B', months: { library: 1, math: 1, phonics: 1 } },
          { id: 'c2', name: '별님반', teacher: '최선생님', code: 'STR915', level: 'A', months: { library: 1, math: 1, phonics: 1 } },
          { id: 'c3', name: '무지개반', teacher: '정선생님', code: 'RBW307', level: 'C', months: { library: 1, math: 1, phonics: 0 } }
        ],
        teachers: [
          { id: 't1', name: '이선생님', contact: 'lee.t@example.com', login: 'kakao', status: '사용 중', classes: ['c1'] },
          { id: 't2', name: '최선생님', contact: '010-0000-1111', login: 'naver', status: '사용 중', classes: ['c2'] },
          { id: 't3', name: '정선생님', contact: 'jung.t@example.com', login: 'google', status: '사용 중', classes: ['c3'] },
          { id: 't4', name: '강선생님', contact: '010-0000-2222', login: '-', status: '초대 보냄', classes: [] }
        ],
        schedule: { c1: ['library', 'math', 'phonics', 'library', 'math'], c2: ['phonics', 'library', 'math', 'phonics', ''], c3: ['math', '', 'library', '', 'math'] },
        invoices: [
          { no: 'INV-2027-031', date: '2027-02-20', item: '3개 상품 · 50명 · 1년 (예시 단가 ₩180,000/명·상품)', amount: 27000000, status: '입금 완료', tax: '세금계산서 발행' }
        ],
        students
      }
    };
    s.activity = schoolHistory(s.school); s.schoolNotices = SEED_NOTICES.slice();
    return s;
  }

  /* 8 Dec 2026: what school teachers and classroom tablets do, so the 관리자 site shows real records.
     One line per action: d = date, t = time, who = teacher id (t1…) or child id (s0…), kind = login | lesson | material | play,
     prog / mat / how / mins. live = made while showing the demo (shown as 방금 on the staff side). History is made from the ids. */
  const MATS = {
    library: [['Reading Book · Level A · 8', 'B'], ['Reading Book · Level B · 8', 'B'], ['Workbook · Level B · 8', 'W'], ['My Mate (Gerry가 읽어 주기)', 'S'], ['THINK 과학 영상', 'V'], ['CREATE 활동', 'G']],
    math: [['Week 1 · 수업 영상', 'V'], ['Week 1 · 게임', 'G'], ['Week 1 워크시트', 'W'], ['Week 2 · 원 찾기 영상', 'V'], ['Week 2 · 게임', 'G'], ['Discussion (말하기)', 'S']],
    phonics: [['Ruby 1 · Daily Essay 영상', 'V'], ['Ruby 1 · Alphabet Reading', 'G'], ['Ruby 1 워크시트', 'W'], ['Ruby 1 · Dictation', 'G'], ['Ruby 1 · Speaking Time', 'S'], ['Ruby 1 · Library 책', 'B']]
  };
  const HOW = { V: '교실 화면에 틀기', W: '인쇄', S: '반 전체 말하기', G: '태블릿으로 같이 하기', B: '태블릿으로 같이 하기' };
  const hh = str => { let h = 7; for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) >>> 0; h ^= h >>> 16; h = Math.imul(h, 0x45d9f3b) >>> 0; h ^= h >>> 16; return h >>> 0; };
  const rn = (k, lo, hi) => lo + hh(k) % (hi - lo + 1);
  const dayStr = off => { const x = new Date('2027-03-15T12:00:00'); x.setDate(x.getDate() - off); return x.toISOString().slice(0, 10); };
  const hm = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  function schoolHistory(school) {
    const out = [], weekday = off => off % 7 !== 1 && off % 7 !== 2;   // 15 March 2027 is a Monday
    school.teachers.filter(t => t.status === '사용 중').forEach(t => {
      const c = school.classes.find(x => t.classes.includes(x.id)); if (!c) return;
      const progs = Object.keys(c.months).filter(p => c.months[p] && school.licence.products.includes(p));
      for (let off = 27; off >= 0; off--) {   // off 0 = this morning, so the demo opens with today's records
        if (!weekday(off) || (off && rn(t.id + 'skip' + off, 0, 5) === 0)) continue;
        if (t.id === 't3' && off < 7) continue;   // 정선생님 has not opened anything this week (shows on the 원장 check list)
        out.push({ d: dayStr(off), t: hm(8, rn(t.id + 'lt' + off, 30, 55)), who: t.id, kind: 'login', cls: c.id });
        const n = off ? rn(t.id + 'n' + off, 1, 3) : rn(t.id + 'n0', 1, 2);
        for (let i = 0; i < n; i++) {
          const p = progs[rn(t.id + 'p' + off + i, 0, progs.length - 1)], m = MATS[p][rn(t.id + 'm' + off + i, 0, MATS[p].length - 1)];
          out.push({ d: dayStr(off), t: hm(9 + i * 2, rn(t.id + 'mi' + off + i, 0, 5) * 10), who: t.id, kind: m[1] === 'W' || m[1] === 'V' ? 'material' : 'lesson', cls: c.id, prog: p, mat: m[0], how: HOW[m[1]], mins: rn(t.id + 'mn' + off + i, 5, 30) });
        }
      }
    });
    school.students.forEach((k, i) => {
      const c = school.classes.find(x => x.id === k.classId), quiet = k.lastPlayed === '2주 전' || c.id === 'c3' ? (c.id === 'c3' ? 7 : 15) : 0, first = k.lastPlayed === '오늘' ? 0 : k.lastPlayed === '어제' ? 1 : 3;
      const progs = Object.keys(c.months).filter(p => c.months[p]);
      for (let off = 27; off >= Math.max(first, quiet); off--) {
        if (!weekday(off) || (off && rn(k.id + 'k' + off, 0, 9) < 4)) continue;
        const p = progs[rn(k.id + 'kp' + off, 0, progs.length - 1)];
        if (!off) out.push({ d: dayStr(0), t: hm(10, rn(k.id + 'kl', 0, 2) * 10), who: k.id, kind: 'login', cls: c.id });
        out.push({ d: dayStr(off), t: hm(off ? rn(k.id + 'kh' + off, 9, 14) : 10, rn(k.id + 'km' + off, 0, 5) * 10), who: k.id, kind: 'play', cls: c.id, prog: p, mins: rn(k.id + 'kx' + off, 5, 20) });
      }
    });
    return out.sort((a, b) => (b.d + b.t).localeCompare(a.d + a.t));
  }

  // 지사 (9 Dec 2026): 본사 adds, changes and removes them. Each 지사 looks after its 구 and answers that area itself.
  // can: approve = may approve new GP FRIENDS teachers, settle = may see GP FRIENDS 정산, notify = may send 알림톡 to its area.
  function BRANCHES0() {
    return [
      { id: 'br1', name: '송파지사', boss: '오지점장', contact: 'songpa@gpeis.co.kr', areas: ['서울특별시 송파구', '서울특별시 강동구'], status: 'on', can: { approve: false, settle: true, notify: true } },
      { id: 'br2', name: '강남지사', boss: '문지사장', contact: 'gangnam@gpeis.co.kr', areas: ['서울특별시 강남구', '서울특별시 서초구'], status: 'on', can: { approve: false, settle: false, notify: true } },
      { id: 'br3', name: '마포지사', boss: '(모집 중)', contact: '-', areas: ['서울특별시 마포구', '서울특별시 서대문구'], status: 'ready', can: { approve: false, settle: false, notify: false } },
      { id: 'br4', name: '경기남부지사', boss: '한실장', contact: 'gyeonggi-s@gpeis.co.kr', areas: ['경기도 성남시 분당구', '경기도 성남시 수정구', '경기도 성남시 중원구', '경기도 용인시 수지구'], status: 'on', can: { approve: false, settle: false, notify: true } },
      { id: 'br5', name: '제주지사', boss: '(모집 중)', contact: '-', areas: ['제주특별자치도'], status: 'ready', can: { approve: false, settle: false, notify: false } }
    ];
  }
  const SEED_NOTICES = [{ id: 'n-seed1', at: '2027-03-12 10:00', title: '교실 태블릿 점검 안내', body: '3월 19일(금) 저녁 8시~9시에 서비스 점검이 있어요. 이 시간에는 교실 태블릿과 수업 자료가 잠시 열리지 않아요.' }];
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      // version 13 (8 Dec) → 14 (9 Dec): keep live records and changes; add every class's children, areas and 지사. Anything older starts again.
      if (d && d.version === 13) { const keep = d; const f = seed(); keep.version = 14; keep.school.students = f.school.students; keep.school.classes.forEach(c => delete c.count);
        keep.otherSchools = f.otherSchools; keep.school.area = f.school.area; keep.branches = f.branches;
        keep.activity = [...keep.activity.filter(a => a.live), ...schoolHistory(keep.school)].sort((a, b) => (b.d + b.t).localeCompare(a.d + a.t)); save(keep); return keep; }
      if (d && d.version === 14) { if (!d.branches.some(b => b.id === 'br4')) { d.branches.push(...BRANCHES0().filter(b => b.id === 'br4' || b.id === 'br5')); save(d); } return d; }
    } catch (e) {}
    const d = seed(); save(d); return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  let db = load();
  // Two tabs (platform + 관리자 site) share one browser storage: when the other tab saves, pick it up and tell the page.
  window.addEventListener('storage', e => { if (e.key === KEY) { db = load(); window.dispatchEvent(new Event('gpdemo:change')); } });
  let session = null;
  try { session = JSON.parse(STORE.getItem(SESSION)); } catch (e) {}
  const setSession = s => { session = s; try { s ? STORE.setItem(SESSION, JSON.stringify(s)) : STORE.removeItem(SESSION); } catch (e) {} };
  const fam = () => db.families.kim;

  window.API = {
    PRODUCTS, BUNDLE, PLANS, PBL, planOf,
    session: () => session,
    reset() { db = seed(); save(db); setSession(null); },

    // Accounts. Every social button logs into the same dummy parent; the real site sends the parent to Kakao/Naver/Google.
    async login(role, via, extra) { await wait(500); setSession({ role, via: via || 'demo', ...(extra || {}) }); if (role === 'teacher') this.track({ who: 't1', kind: 'login', cls: 'c1' }); return session; },
    async logout() { await wait(150); setSession(null); },

    // Parent
    async family() { await wait(200); return JSON.parse(JSON.stringify(fam())); },
    async hasProduct(id) { await wait(80); const pl = planOf(id), s = fam().subs[id] || (pl && fam().subs[pl.id]); return !!s && s.status !== 'ended'; },
    async subscribe(id, method) {
      await wait(1200);
      const p = PLANS.find(x => x.id === id) || PRODUCTS.find(x => x.id === id), t = today();
      fam().subs[id] = { status: 'active', since: t, next: plusMonth(t), method };
      fam().receipts.unshift({ date: t, item: p.name + ' 첫 달', amount: p.price, method });
      save(db); return fam().subs[id];
    },
    async cancel(id) { await wait(600); const s = fam().subs[id]; if (s) { s.status = 'cancelled'; save(db); } return s; },
    async resume(id) { await wait(600); const s = fam().subs[id]; if (s) { s.status = 'active'; save(db); } return s; },
    async addChild(name, face) {
      await wait(400); const f = fam();
      if (f.children.length >= 4) throw new Error('아이는 4명까지 등록할 수 있어요.');
      f.children.push({ id: 'k' + Date.now(), name, face, level: 'A', progress: { library: 0, math: 0, phonics: 0, pbl: 0 } });
      save(db); return f.children;
    },

    // School
    async school() { await wait(250); return JSON.parse(JSON.stringify(db.school)); },
    async findClass(code) { await wait(500); return db.school.classes.find(c => c.code === code.toUpperCase()) || null; },
    async addClass(name, teacher, level) {
      await wait(450); const id = 'c' + Date.now();
      const code = 'NEW' + String(Math.floor(100 + Math.random() * 900));
      db.school.classes.push({ id, name, teacher, code, level, months: { library: 1, math: 1, phonics: 1 }, count: 0 });
      db.school.schedule[id] = ['', '', '', '', ''];
      save(db); return id;
    },
    async setMonth(classId, product, on) { await wait(250); const c = db.school.classes.find(x => x.id === classId); c.months[product] = on ? 1 : 0; save(db); },

    // Teachers: the school admin invites by email or phone; the teacher opens the invite link and signs in with
    // Kakao / Naver / Google / email. Until then the status is "초대 보냄".
    async inviteTeacher(name, contact, classId) {
      await wait(500); const id = 't' + Date.now();
      if (classId) db.school.teachers.forEach(x => x.classes = x.classes.filter(k => k !== classId));
      db.school.teachers.push({ id, name, contact, login: '-', status: '초대 보냄', classes: classId ? [classId] : [] });
      if (classId) db.school.classes.find(c => c.id === classId).teacher = name;
      save(db); return id;
    },
    async acceptInvite(id) { await wait(500); const t = db.school.teachers.find(x => x.id === id); t.status = '사용 중'; t.login = 'kakao'; save(db); },
    async assignTeacher(teacherId, classId) {
      await wait(300); const t = db.school.teachers.find(x => x.id === teacherId), c = db.school.classes.find(x => x.id === classId);
      db.school.teachers.forEach(x => x.classes = x.classes.filter(k => k !== classId));
      t.classes.push(classId); c.teacher = t.name; save(db);
    },
    async removeTeacher(id) {
      await wait(400); const t = db.school.teachers.find(x => x.id === id);
      db.school.classes.forEach(c => { if (c.teacher === t.name) c.teacher = '(미정)'; });
      db.school.teachers = db.school.teachers.filter(x => x.id !== id); save(db);
    },

    // GP staff (super admin). Real version: a separate GP-only login with two-step sign-in; every look at a
    // school's or family's details is logged.
    async staffOverview() {
      await wait(300);
      const s = db.school, fams = Object.values(db.families);
      const mine = { id: s.id, name: s.name, admin: s.admin, area: s.area, products: s.licence.products, seats: s.licence.seats, used: s.licence.used, status: s.licence.state === 'paused' ? '이용 멈춤' : '이용 중', paid: '입금 완료', to: s.licence.to };
      return JSON.parse(JSON.stringify({ schools: [mine, ...db.otherSchools], families: fams, log: db.accessLog }));
    },
    async staffOpen(what, why) {
      await wait(150); const d = new Date();
      db.accessLog.unshift({ at: '2027-03-15 ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), who: 'GP 운영자', what, why });
      save(db);
    },
    raw() { return JSON.parse(JSON.stringify(db)); },

    // Activity from school teachers and classroom tablets (saved at once, so a link that opens a new tab still counts).
    track(ev) {
      const d = new Date();
      db.activity.unshift({ d: today(), t: hm(d.getHours(), d.getMinutes()), live: true, ...ev }); save(db);
    },
    activity() { return JSON.parse(JSON.stringify(db.activity)); },
    daysAgo(d) { return Math.round((new Date(today() + 'T12:00:00') - new Date(d + 'T12:00:00')) / 864e5); },
    // GP staff switch a school's licence on or off; the principal, teachers and tablets see it straight away.
    async setLicenceState(state) { await wait(300); db.school.licence.state = state; save(db); },
    // Notices GP staff send to this school (관리자 → 알림톡). Shown as a banner to the principal and teachers.
    addSchoolNotice(n) { const d = new Date(); db.schoolNotices.unshift({ id: 'n' + Date.now(), at: today() + ' ' + hm(d.getHours(), d.getMinutes()), ...n }); save(db); },
    schoolNotices() { return JSON.parse(JSON.stringify(db.schoolNotices)); },

    // 교육센터 inquiries. Real version: a table in Supabase; the parent and the teacher get a 알림톡 or email.
    counselorFor(sido, gu) { const c = db.counselors.find(x => x.areas.includes(sido + ' ' + gu)); return c ? { id: c.id, name: c.name } : null; },
    async addInquiry(q) {
      await wait(700);
      const id = 'Q-' + String(db.inquiries.length + 1).padStart(4, '0');
      const c = this.counselorFor(q.sido, q.gu);
      const item = { id, at: today(), status: 'new', counselor: c ? c.id : null, family: session && session.role === 'parent' ? 'kim' : null, ...q };
      db.inquiries.unshift(item); save(db); return { id, counselor: c };
    },
    async myInquiries() { await wait(200); return JSON.parse(JSON.stringify(db.inquiries.filter(q => q.family === 'kim'))); },
    async counselorInbox(cid) {
      await wait(250); const c = db.counselors.find(x => x.id === cid);
      return JSON.parse(JSON.stringify({ me: c, items: db.inquiries.filter(q => q.counselor === cid) }));
    },
    async answerInquiry(id, reply, how) {
      await wait(500); const q = db.inquiries.find(x => x.id === id);
      q.status = 'answered'; q.reply = reply; q.replyHow = how; q.replyAt = today(); save(db);
    },
    // an area like '경기도 성남시 분당구' belongs to a branch that lists it, or lists the whole '경기도'
    inArea(areas, a) { return !!a && areas.some(x => a === x || a.startsWith(x + ' ')); },
    branchFor(a) { return JSON.parse(JSON.stringify(db.branches.find(b => b.status !== 'off' && this.inArea(b.areas, a)) || null)); },
    branches() { return JSON.parse(JSON.stringify(db.branches || [])); },
    saveBranch(b) { const i = db.branches.findIndex(x => x.id === b.id); if (i >= 0) db.branches[i] = { ...db.branches[i], ...b }; else db.branches.push({ ...b, id: 'br' + Date.now() }); save(db); },
    removeBranch(id) { db.branches = db.branches.filter(x => x.id !== id); save(db); },
    async allInquiries() { await wait(250); return JSON.parse(JSON.stringify({ items: db.inquiries, counselors: db.counselors })); },
    async assignInquiry(id, cid) { await wait(300); const q = db.inquiries.find(x => x.id === id); q.counselor = cid || null; save(db); }
  };
})();
