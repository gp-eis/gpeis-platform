/* Front door sample: screens. Data comes from backend.js (window.API), which is pretend.
   Every text is written twice, L('Korean', 'English'); the switch in the yellow bar picks one (saved in this browser). */
(function () {
  const $app = document.getElementById('app');  const $modal = document.getElementById('modal');
  const $toast = document.getElementById('toast');
  const P = API.PRODUCTS;
  const prod = id => P.find(p => p.id === id) || API.PLANS.find(p => p.id === id) || (id === 'pbl' ? API.PBL : undefined);
  const won = n => '₩' + n.toLocaleString('ko-KR');
  const face = f => `assets/faces/face-${f}.webp`;
  const art = id => ({ library: 'gb', math: 'math', phonics: 'phonics', pbl: 'pbl', gpfis: 'pbl' })[id];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const artBox = (id, cls = 'art') => `<div class="${cls} ${art(id)}">${id === 'phonics' ? '<span>A b c</span>' : ''}</div>`;
  let parentOk = false;
  try { parentOk = sessionStorage.getItem('gpdemo.parentOk') === '1'; } catch (e) {}

  /* ---------- Language ---------- */
  let lang = 'ko';
  try { lang = localStorage.getItem('gpdemo.lang') || 'ko'; } catch (e) {}
  { const q = new URLSearchParams(location.search).get('lang'); if (q === 'en' || q === 'ko') lang = q; }   // ...?lang=en opens the English version directly
  const L = (ko, en) => lang === 'en' ? en : ko;
  const unit = p => L(p.unit, p.unitEn);
  // Words that come from the sample data (statuses, payment methods, receipts). Names of people and schools stay as they are.
  const DATA_EN = {
    '2주 전': '2 weeks ago', '오늘': 'Today', '어제': 'Yesterday', '3일 전': '3 days ago',
    '사용 중': 'Active', '초대 보냄': 'Invite sent', '입금 완료': 'Paid', '입금 전': 'Not paid', '이용 중': 'Active',
    '견적 보냄': 'Quote sent', '무료 체험 (3/31까지)': 'Free trial (until 31 Mar)', '세금계산서 발행': 'Tax invoice issued',
    '카카오페이': 'Kakao Pay', '네이버페이': 'Naver Pay', '굿즈 10% 할인': '10% off goods', '(미정)': '(none)', 'GP 운영자': 'GP staff',
    '하준 · Fresh Math 3월 숲 수료증': '하준 · Fresh Math March forest certificate',
    '해바라기 영어유치원 원생 명단 열람': 'Opened 해바라기 영어유치원 student list', '3월 명단 등록 도움': 'Help loading the March list',
    '기관 명단 등록 도움': 'Help loading a school list', '부모님 문의 응대': 'Answering a parent', '결제·환불 처리': 'Payment or refund', '오류 확인': 'Checking an error',
    '3개 상품 · 50명 · 1년 (예시 단가 ₩180,000/명·상품)': '3 products · 50 children · 1 year (example ₩180,000 per child per product)',
    '해바라기 영어유치원 · 서연': '해바라기 영어유치원 · 서연'
  };
  const dv = s => {
    if (lang !== 'en' || s == null) return s;
    if (DATA_EN[s]) return DATA_EN[s];
    return String(s).replace('신용카드', 'Card').replace(' 첫 달', ' first month').replace(/ 3월$/, ' March');
  };
  function paintBar() {
    document.getElementById('sampleNote').innerHTML = window.GP_ADMIN ? L('<b>관리자 사이트 샘플</b> · 고객 사이트와 따로인 주소 (예: admin.gpeis.co.kr)', '<b>Admin site sample</b> · a separate address from the customer site (e.g. admin.gpeis.co.kr)') : L('<b>샘플 화면</b> · 실제 계정·결제 없음', '<b>Sample only</b> · no real accounts or payments');
    document.getElementById('resetDemo').textContent = L('처음 상태로', 'Reset demo');
    document.querySelectorAll('[data-lang]').forEach(b => { b.classList.toggle('on', b.dataset.lang === lang); b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    document.documentElement.lang = lang;
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
    lang = b.dataset.lang; try { localStorage.setItem('gpdemo.lang', lang); } catch (e) {}
    paintBar(); render(true);
  });

  function toast(msg) { $toast.textContent = msg; $toast.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => $toast.hidden = true, 2600); }
  function modal(html) { $modal.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`; $modal.hidden = false; }
  // Start PBL, Let's Go Readers, Fresh Math / GB Magic Library, Math Lab, Logic Essay
  const KLOGO = '<span class="klogo" role="img" aria-label="Play Kinder">' + [...'Play Kinder'].map((c, k) => c === ' ' ? '<i>&nbsp;</i>' : `<i style="color:${['#e8343d', '#2f6fd0', '#2e9a55', '#f0a51a', '#f47c6c', '#7a4fb5'][k % 6]}">${c}</i>`).join('') + '</span>';
  const PARTNER = () => L('GP 협력 교육기관에서만 만날 수 있습니다.', 'Only available at GP partner schools.');
  const LOGO_DOTS = '<span class="dots six">' + ['#e8343d', '#8ccbff', '#b9e59c', '#f5c21a', '#f47c6c', '#f3ddd0'].map(c => `<b style="background:${c}"></b>`).join('') + '</span>';
  function closeModal() { $modal.hidden = true; $modal.innerHTML = ''; }
  $modal.addEventListener('click', e => { if (e.target === $modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$modal.hidden) closeModal(); });
  document.getElementById('resetDemo').onclick = () => { API.reset(); parentOk = false; shown.clear(); try { sessionStorage.removeItem('gpdemo.parentOk'); localStorage.removeItem('gpdemo.tabletClass'); localStorage.removeItem('gpf-demo-v2'); localStorage.removeItem('gpdemo.alimtalkSent'); } catch (e) {} Object.assign(kidState, { code: '', cls: null, kid: null, tries: [] }); toast(L('샘플을 처음 상태로 되돌렸어요', 'The sample is back to the start')); location.hash = '#/'; render(); };

  const topbar = (right) => `
    <header class="top"><div class="wrap">
      <a class="logo" href="#/">${LOGO_DOTS}GPEIS${window.GP_ADMIN ? `<small class="adm-tag">${L('관리자', 'Admin')}</small>` : ''}</a>
      <nav>${right}</nav>
    </div></header>`;
  const ROLE_HOME = { parent: '#/family', teacher: '#/teacher', gpfteacher: '#/visit-teacher', admin: '#/admin', staff: '#/staff', counselor: '#/counselor' };
  const authNav = () => {
    const s = API.session();
    const here = (location.hash.slice(2).split(/[/?]/)[0]) || '';
    const tab = (to, ko, en) => `<a class="tab ${here === to ? 'on' : ''}" href="#/${to}">${L(ko, en)}</a>`;
    const tabs = `<div class="tabs">${tab('about', 'GPEIS 소개', 'About')}${tab('programs', '프로그램', 'Programs')}${tab('books', '책', 'Books')}${tab('activities', '활동', 'Activities')}${tab('friends', 'GP FRIENDS', 'GP FRIENDS')}</div>`;
    const ask = `<a class="btn util ask" href="#/consult"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="currentColor"/></svg>${L('GP INSIGHT 상담', 'Ask a mentor')}</a>`;
    if (!s) return tabs + `<div class="utils">${ask}<a class="util-link" href="#/school-login">${L('기관·선생님 로그인', 'School & teacher log-in')}</a><a class="btn primary" href="#/login">${L('로그인 / 가입', 'Log in / Sign up')}</a></div>`;
    const name = { parent: L('우리 가족', 'My family'), teacher: L('선생님 화면', 'Teacher'), admin: L('기관 관리', 'School admin'), staff: L('관리자', 'Admin'), gpfteacher: L('GP FRIENDS 선생님', 'GP FRIENDS teacher'), counselor: L('상담 선생님', 'Counsellor') }[s.role];
    return (s.role === 'parent' ? tabs : '') + `<div class="utils">${s.role === 'parent' ? ask : ''}<a class="btn" href="${ROLE_HOME[s.role]}">${name}</a><button class="util-link" data-logout>${L('로그아웃', 'Log out')}</button></div>`;
  };
  function bindCommon() {
    $app.querySelectorAll('[data-logout]').forEach(b => b.onclick = async () => { await API.logout(); parentOk = false; try { sessionStorage.removeItem('gpdemo.parentOk'); } catch (e) {} location.hash = '#/'; if (window.GP_ADMIN) render(); });
  }
  /* The turning GPEIS sticker used as a divider: it sits in the middle and gives the next band room to breathe */
  const divider = () => `<div class="divider" aria-hidden="true"><i></i>${badge()}<i></i></div>`;
  const notYet = () => toast(L('샘플에서는 아직 동작하지 않아요', 'Not working in the sample yet'));

  /* A slowly turning round sticker with the learning steps */
  const badge = () => `<div class="badge-spin" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="ring" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs>
    <g class="ring"><text textLength="446" lengthAdjust="spacing"><textPath href="#ring" textLength="446" lengthAdjust="spacing">READ · THINK · DISCOVER · LISTEN · SPEAK ·</textPath></text></g>
    <circle cx="100" cy="100" r="40" class="core"/><text x="100" y="106" text-anchor="middle" class="core-t">GPEIS</text></svg></div>`;

  /* Simple original pictures built from circles, triangles and blocks (used on product cards and worksheet previews) */
  const MOTIFS = {
    mountain: '<circle cx="152" cy="38" r="20" fill="var(--hl-y)"/><path d="M18 130 80 38l62 92z" fill="var(--ink)"/><path d="M92 130l44-58 48 58z" fill="var(--c-fm)"/><path d="M80 38 65 60l15-7 15 7z" fill="#fff"/>',
    cave: '<path d="M26 130V82a74 62 0 0 1 148 0v48z" fill="var(--ink)"/><path d="M68 130V98a32 30 0 0 1 64 0v32z" fill="var(--hl-y)"/><circle cx="100" cy="104" r="9" fill="#fff"/><circle cx="160" cy="30" r="8" fill="var(--c-pbl)"/>',
    globe: '<circle cx="96" cy="74" r="52" fill="var(--c-lgr)"/><path d="M44 74h104M96 22c-27 20-27 84 0 104M96 22c27 20 27 84 0 104" stroke="#fff" stroke-width="5" fill="none"/><path d="M152 14v52" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M154 18l28 13-28 13z" fill="var(--c-pbl)"/>',
    sound: '<circle cx="78" cy="78" r="40" fill="var(--c-pbl)"/><path d="M112 68l32 10-32 12z" fill="var(--hl-y)"/><circle cx="92" cy="64" r="6" fill="var(--ink)"/><path d="M154 50q14 28 0 56M172 38q22 40 0 80" stroke="var(--ink)" stroke-width="6" fill="none" stroke-linecap="round"/>',
    medal: '<path d="M68 8l32 54 32-54z" fill="var(--c-lgr)"/><circle cx="100" cy="88" r="42" fill="var(--hl-y)"/><path d="M100 62l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="#fff"/>',
    bee: '<path d="M36 62l24-14 24 14v28l-24 14-24-14z" fill="var(--hl-y)"/><path d="M84 90l24-14 24 14v28l-24 14-24-14z" fill="var(--hl-y)"/><path d="M84 34l24-14 24 14v28l-24 14-24-14z" fill="var(--ink)"/><ellipse cx="160" cy="54" rx="21" ry="15" fill="var(--hl-y)"/><path d="M154 40v28M166 40v28" stroke="var(--ink)" stroke-width="5"/><ellipse cx="156" cy="34" rx="10" ry="6" fill="#fff"/>',
    paw: '<ellipse cx="100" cy="94" rx="36" ry="29" fill="var(--ink)"/><circle cx="56" cy="60" r="14" fill="var(--ink)"/><circle cx="85" cy="36" r="14" fill="var(--ink)"/><circle cx="117" cy="36" r="14" fill="var(--ink)"/><circle cx="146" cy="60" r="14" fill="var(--ink)"/><circle cx="100" cy="96" r="11" fill="var(--hl-p)"/>',
    sprout: '<path d="M58 98h84l-11 36H69z" fill="var(--c-pbl)"/><path d="M100 98V52" stroke="var(--ink)" stroke-width="6"/><path d="M100 70c-36 4-46-18-44-36 24-4 44 8 44 36z" fill="var(--c-fm)"/><path d="M100 56c32 2 42-16 40-32-22-4-40 8-40 32z" fill="var(--c-fm)"/>',
    tangram: '<path d="M38 112l42-42 42 42z" fill="var(--c-lgr)"/><rect x="92" y="40" width="36" height="36" fill="var(--hl-y)"/><path d="M128 40l32-26v52z" fill="var(--c-pbl)"/><path d="M122 112l36-36v36z" fill="var(--c-ml)"/><path d="M38 112l-22-28h28z" fill="var(--c-fm)"/>',
    scale: '<path d="M100 30v92M58 126h84" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/><path d="M38 54l124-16" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><path d="M18 58h42a21 21 0 0 1-42 0z" fill="var(--c-pbl)"/><path d="M140 42h42a21 21 0 0 1-42 0z" fill="var(--c-lgr)"/><circle cx="100" cy="30" r="9" fill="var(--hl-y)"/>',
    sort: '<rect x="14" y="36" width="52" height="68" rx="12" fill="#fff"/><circle cx="40" cy="70" r="16" fill="var(--c-pbl)"/><rect x="74" y="36" width="52" height="68" rx="12" fill="#fff"/><path d="M100 52l18 32H82z" fill="var(--c-lgr)"/><rect x="134" y="36" width="52" height="68" rx="12" fill="#fff"/><rect x="145" y="55" width="30" height="30" fill="var(--c-fm)"/>',
    clock: '<circle cx="100" cy="70" r="54" fill="#fff" stroke="var(--ink)" stroke-width="7"/><path d="M100 70V36M100 70l25 14" stroke="var(--c-pbl)" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="70" r="6" fill="var(--ink)"/>',
    book: '<g class="mv mv-tilt"><path d="M100 42c-20-14-50-14-72-6v82c22-8 52-8 72 6z" fill="#fff"/><path d="M100 42c20-14 50-14 72-6v82c-22-8-52-8-72 6z" fill="var(--hl-y)"/><path d="M100 42v82" stroke="var(--ink)" stroke-width="5"/></g><circle class="mv mv-float" cx="152" cy="26" r="12" fill="var(--c-pbl)"/><circle class="mv mv-float d2" cx="44" cy="22" r="7" fill="var(--c-lgr)"/>',
    brush: '<path d="M30 88a62 46 0 1 1 106 32c-14 9-19-12-36-8-22 6-58 8-70-24z" fill="var(--ink)"/><circle cx="66" cy="72" r="10" fill="var(--c-pbl)"/><circle cx="96" cy="56" r="10" fill="var(--hl-y)"/><circle cx="126" cy="70" r="10" fill="var(--c-lgr)"/><path d="M168 18l14 12-36 48-12-8z" fill="var(--c-fm)"/>',
    letters: '<g class="mv mv-bob"><rect x="18" y="52" width="52" height="52" rx="10" fill="var(--c-pbl)"/><text x="44" y="91" font-size="38" fill="#fff" font-family="Jost,sans-serif" font-weight="600" text-anchor="middle">A</text></g><g class="mv mv-bob d2"><rect x="74" y="34" width="52" height="52" rx="10" fill="var(--c-lgr)"/><text x="100" y="73" font-size="38" fill="#fff" font-family="Jost,sans-serif" font-weight="600" text-anchor="middle">b</text></g><g class="mv mv-bob d3"><rect x="130" y="58" width="52" height="52" rx="10" fill="var(--c-fm)"/><text x="156" y="96" font-size="38" fill="#fff" font-family="Jost,sans-serif" font-weight="600" text-anchor="middle">c</text></g>',
    speech: '<path d="M30 26h112a16 16 0 0 1 16 16v42a16 16 0 0 1-16 16H82l-28 26v-26H30a16 16 0 0 1-16-16V42a16 16 0 0 1 16-16z" fill="var(--ink)"/><circle cx="56" cy="63" r="8" fill="var(--hl-y)"/><circle cx="86" cy="63" r="8" fill="#fff"/><circle cx="116" cy="63" r="8" fill="var(--hl-p)"/><circle cx="170" cy="112" r="10" fill="var(--c-lgr)"/>',
    pen: '<g class="mv mv-write"><path d="M148 18l28 28-80 80-38 10 10-38z" fill="var(--c-le)"/><path d="M68 98l28 28-38 10z" fill="var(--ink)"/></g><path class="mv mv-draw" pathLength="1" d="M22 132h70" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><circle class="mv mv-float" cx="40" cy="40" r="12" fill="var(--hl-y)"/>',
    blocks: '<rect class="mv mv-bob" x="26" y="76" width="52" height="52" rx="8" fill="var(--c-pbl)"/><rect class="mv mv-bob d2" x="82" y="76" width="52" height="52" rx="8" fill="var(--hl-y)"/><rect class="mv mv-drop" x="54" y="20" width="52" height="52" rx="8" fill="var(--c-lgr)"/><circle class="mv mv-roll" cx="164" cy="100" r="26" fill="var(--c-fm)"/>',
    flask: '<g class="mv mv-tilt"><path d="M84 18h32v38l36 62a9 9 0 0 1-8 14H56a9 9 0 0 1-8-14l36-62z" fill="#fff" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/><path d="M64 98h72l13 24a3 3 0 0 1-3 5H54a3 3 0 0 1-3-5z" fill="var(--c-ml)"/><circle class="mv mv-bubble" cx="92" cy="110" r="5" fill="#fff"/><circle class="mv mv-bubble d2" cx="114" cy="117" r="4" fill="#fff"/></g><circle class="mv mv-float" cx="160" cy="34" r="9" fill="var(--hl-y)"/>',
    count: '<g class="mv mv-pop"><circle cx="46" cy="50" r="22" fill="var(--c-fm)"/><text x="46" y="59" font-size="26" fill="#fff" font-family="Jost,sans-serif" font-weight="600" text-anchor="middle">1</text></g><g class="mv mv-pop d2"><circle cx="100" cy="50" r="22" fill="var(--hl-y)"/><text x="100" y="59" font-size="26" fill="var(--ink)" font-family="Jost,sans-serif" font-weight="600" text-anchor="middle">2</text></g><g class="mv mv-pop d3"><circle cx="154" cy="50" r="22" fill="var(--c-pbl)"/><text x="154" y="59" font-size="26" fill="#fff" font-family="Jost,sans-serif" font-weight="600" text-anchor="middle">3</text></g><path d="M24 104h152M24 120h100" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/>'
  };
  const motif = (m, cls = 'motif') => `<svg class="${cls}" viewBox="0 0 200 140" aria-hidden="true">${MOTIFS[m] || ''}</svg>`;
  const PROD_MOTIF = { library: 'book', math: 'count', phonics: 'letters' };
  /* Product logos: put the file in assets/logos/ and write its name here, e.g. pbl: 'assets/logos/start-pbl.png'.
     While a logo is empty the card shows the product name in its place. */
  const PROD_LOGO = { pbl: 'assets/logos/start-pbl.png', phonics: 'assets/logos/lets-go-readers.png', math: 'assets/logos/fresh-math.png', library: 'assets/logos/gb-magic-library.webp', 'math-lab': 'assets/logos/math-lab.png', 'logic-essay': 'assets/logos/logic-essay.png' };
  const plogo = (key, name) => PROD_LOGO[key] ? `<img class="plogo" src="${PROD_LOGO[key]}" alt="${name}">` : name;

  /* One worksheet spread: a bold picture page on the left, a draw-and-write page on the right */
  const sheet = (sh, i) => sh.img ? `<figure class="wsheet wimg"><img src="${sh.img}" alt="${esc(sh.t)}" loading="lazy"></figure>` : `<figure class="wsheet sc-${sh.c}">
    <div class="sh-l"><span class="sh-no">0${i + 1}</span><h4>${esc(sh.t)}</h4>${motif(sh.m)}</div>
    <div class="sh-r"><p class="sh-say">${esc(sh.say)}</p><div class="sh-draw"><span>${L('그려 보세요', 'Draw here')}</span></div><p class="sh-write">${esc(sh.w).replace(/___/g, '<i></i>')}</p><span class="sh-star" aria-hidden="true">★</span></div>
  </figure>`;


  /* Hand-drawn doodles (original line drawings) that draw themselves and wiggle */
  const DOODLES = {
    squiggle: [92, 40, 'M4 20c10-18 18 18 28 0s18 18 28 0 18 18 28 0'],
    star: [60, 60, 'M30 5l7 17 18 2-14 12 5 18-16-10-16 10 5-18L5 24l18-2z'],
    spiral: [64, 64, 'M32 32c0-6 8-6 8 0s-14 10-16 0 10-20 22-12 8 28-8 30-30-10-26-30'],
    arrow: [80, 44, 'M4 34c20-24 44-24 66-6M58 12l14 16-20 6'],
    heart: [60, 58, 'M30 52C8 36 4 22 14 14c8-6 14 0 16 6 2-6 8-12 16-6 10 8 6 22-16 38z'],
    sparkle: [44, 44, 'M22 3v38M3 22h38M9 9l26 26M35 9L9 35'],
    crown: [64, 48, 'M8 42L5 14l15 13L32 6l12 21 15-13-3 28z'],
    scribble: [130, 26, 'M4 12c40-8 80-8 120 0-36-2-70 2-100 8'],
    loop: [90, 44, 'M4 30c14-30 34-30 30-8s-22 16-10-2 34-20 60-6']
  };
  const doodle = (n, cls = '') => { const [w, h, p] = DOODLES[n]; return `<svg class="doodle dd-${n} ${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path pathLength="1" d="${p}"/></svg>`; };

  /* Fresh Math card: the booklet's pages slide up one after another. Start PBL card: EES worksheet pages slide sideways. */
  const slideV = () => `<div class="sv" aria-hidden="true"><div class="sv-track">${[1, 2, 3, 4, 5, 6, 1].map(n => `<img src="assets/fmbook/${n}.webp" alt="">`).join('')}</div></div>`;
  /* Card pictures that move, one kind per programme (worksheet pictures are assets/worksheets/<id>-<n>.png) */
  const wsImg = (id, n) => `<img src="assets/worksheets/${id}-${n}.png" alt="">`;
  const pileDeal = (id, ns) => `<div class="pm pm-pile" aria-hidden="true">${ns.map(n => wsImg(id, n)).join('')}</div>`;            // Fresh Math
  const wsHalf = (id, n, side) => `<b style="background-image:url(assets/worksheets/${id}-${n}.png)" class="${side}"></b>`;
  const counterRoll = (id, ns) => `<div class="pm pm-roll" aria-hidden="true"><div class="up"><div>${[...ns, ns[0]].map(n => wsHalf(id, n, 'l')).join('')}</div></div><div class="down"><div>${[ns[0], ...ns.slice(1).reverse(), ns[0]].map(n => wsHalf(id, n, 'r')).join('')}</div></div></div>`;   // Math Lab
  // a page name is "<id>-<n>" (a worksheet) or "contents-<programme>" (the contents spread, shown first since 15 Nov 2026)
  const wsSrc = (id, n) => `assets/worksheets/${typeof n === 'string' ? n : id + '-' + n}.png`;
  const slideUp = (id, ns) => `<div class="sh su ${ns.length === 4 ? 'su4' : ''}" aria-hidden="true"><div class="sh-track">${[...ns, ns[0]].map(n => `<img src="${wsSrc(id, n)}" alt="">`).join('')}</div></div>`;   // Fresh Math
  const readPan = (id, ns) => `<div class="pm pm-read ${ns.length === 4 ? 'pm-read4' : ''}" aria-hidden="true">${ns.map(n => `<b style="background-image:url(${wsSrc(id, n)})"></b>`).join('')}</div>`;   // Let's Go Readers
  const padFlip = (id, ns) => `<div class="pm pm-pad" aria-hidden="true"><i></i>${ns.map(n => wsImg(id, n)).join('')}</div>`;        // Logic Essay
  const slideH = (id = 'ees-park-ranger', ns = ['contents-start-pbl', 1, 2, 3, 'contents-start-pbl']) => `<div class="sh ${ns.length === 4 ? 'sh3' : ''}" aria-hidden="true"><div class="sh-track">${ns.map(n => `<img src="${wsSrc(id, n)}" alt="">`).join('')}</div></div>`;

  /* Front banner: an opened hardcover seen from outside (back cover, spine, front cover); the reading books and the workbook take turns */
  const HERO_BOOKS = [   // id, height / width of the cover spread, label, then the banner colours that contrast with this cover:
    // background, text, first highlight (and its text), second highlight (and its text), main button (and its text)
    ['rb-b8', .5867, 'GB Magic Library Reading Book · Level B · 8', ['#ffd95e', '#151e4b', '#2c5855', '#fff', '#fffdf6', '#151e4b', '#2c5855', '#fff']],
    ['wb-b8', .5867, 'GB Magic Library Reading Literacy workbook · Level B · 8', ['#1f4a47', '#fff', '#ffd426', '#151e4b', '#f0553f', '#fff', '#ffd426', '#151e4b']],
    ['rb-a8', .5133, 'GB Magic Library Reading Book · Level A · 8', ['#ffb48a', '#151e4b', '#223a6b', '#fff', '#fffdf6', '#151e4b', '#223a6b', '#fff']],
    ['rb-c8', .6707, 'GB Magic Library Reading Book · Level C · 8', ['#a8e6cf', '#151e4b', '#4a2a5e', '#fff', '#fffdf6', '#151e4b', '#4a2a5e', '#fff']]
  ];
  let heroBookTimer = null;
  const half = side => `<div class="b3-cover b3-${side}"><i class="b3-edge"></i><i class="b3-top"></i><i class="b3-bot"></i></div>`;
  const heroBook = () => `<div class="hb" id="hb">${HERO_BOOKS.map(([id, ar, alt], i) => `<div class="hb-book b3 ${i ? '' : 'on'}" role="img" aria-label="${alt}" style="--img:url(assets/covers/${id}.webp);--ar:${ar}">
      <div class="b3-in"><div class="b3-spine"></div>${half('front')}${half('back')}</div><div class="b3-shadow"></div></div>`).join('')}</div>`;
  function startHeroBook() {
    clearInterval(heroBookTimer);
    const el = document.getElementById('hb'); if (!el) return;
    const hero = el.closest('.vibe-hero'), books = [...el.querySelectorAll('.hb-book')];
    let i = +(new URLSearchParams(location.hash.split('?')[1] || '').get('book') || 0) % books.length;   // #/?book=2 opens on the third book
    books.forEach((b, k) => b.classList.toggle('on', k === i));
    const paint = () => ['--hbg', '--hfg', '--m1', '--m1t', '--m2', '--m2t', '--b1', '--b1t'].forEach((v, k) => hero.style.setProperty(v, HERO_BOOKS[i][3][k]));
    hero.classList.add('themed'); paint();
    heroBookTimer = setInterval(() => {
      if (!document.body.contains(el)) return clearInterval(heroBookTimer);
      books[i].classList.remove('on'); books[i].classList.add('out');
      const gone = books[i]; setTimeout(() => gone.classList.remove('out'), 900);
      i = (i + 1) % books.length; books[i].classList.add('on'); paint();
    }, 4200);
  }

  /* GB Magic Library card: a hardcover storybook that opens, turns a page, closes, then the next story (real covers and pages) */
  const FLIP_BOOKS = ['b8-2', 'b8-3', 'b8-4'];
  const flipBook = () => `<div class="fb" id="fb" aria-hidden="true"><div class="fb-book">
      <div class="fb-half fb-l"><img alt=""></div><div class="fb-half fb-r"><img alt=""></div>
      <div class="fb-leaf"><img class="fr" alt=""><img class="bk" alt=""></div>
      <div class="fb-cover"><img alt=""></div>
    </div></div>`;
  async function startFlip() {
    const el = document.getElementById('fb'); if (!el) return;
    const q = c => el.querySelector(c), wait = ms => new Promise(r => setTimeout(r, ms)), alive = () => document.body.contains(el);
    const leaf = q('.fb-leaf'), P = (id, n) => `assets/gbbook/${id}/${n}.webp`;
    let b = 0;
    while (alive()) {
      const id = FLIP_BOOKS[b];
      q('.fb-cover img').src = `assets/gbbook/${id}/cover.webp`;
      q('.fb-l img').src = P(id, 1); q('.fb-r img').src = P(id, 2); q('.fr').src = P(id, 2); q('.bk').src = P(id, 3);
      el.classList.add('swap'); await wait(1900); el.classList.remove('swap'); if (!alive()) return;
      el.classList.add('open'); await wait(2300); if (!alive()) return;
      q('.fb-r img').src = P(id, 4); leaf.classList.add('flip'); await wait(1100); q('.fb-l img').src = P(id, 3); await wait(1900); if (!alive()) return;
      el.classList.remove('open'); await wait(1000);
      leaf.style.transition = 'none'; leaf.classList.remove('flip'); void leaf.offsetWidth; leaf.style.transition = '';
      b = (b + 1) % FLIP_BOOKS.length;
    }
  }

  /* A round face that blinks and talks (original character) */
  const talkFace = () => `<svg class="face" viewBox="0 0 200 200" aria-hidden="true">
      <g class="face-ring"><circle cx="100" cy="100" r="90" fill="#1f3fbf"/><circle cx="100" cy="100" r="80" fill="none" stroke="#9be3dc" stroke-width="16" stroke-dasharray="14 12"/><circle cx="100" cy="100" r="80" fill="none" stroke="#ff9f8c" stroke-width="6" stroke-dasharray="3 23" stroke-linecap="round"/></g>
      <circle cx="100" cy="100" r="66" fill="#ffe45c"/>
      <circle cx="58" cy="112" r="10" fill="#ff9f8c"/><circle cx="142" cy="112" r="10" fill="#ff9f8c"/>
      <g class="face-eye"><circle cx="76" cy="86" r="13" fill="#fff"/><circle cx="78" cy="88" r="6" fill="#17204a"/></g>
      <g class="face-eye"><circle cx="124" cy="86" r="13" fill="#fff"/><circle cx="126" cy="88" r="6" fill="#17204a"/></g>
      <path class="face-shut" d="M78 126q22 12 44 0" fill="none" stroke="#17204a" stroke-width="6" stroke-linecap="round"/>
      <g class="face-open"><path d="M70 118h60a30 30 0 0 1-60 0z" fill="#17204a"/><path d="M84 138a16 12 0 0 1 32 0 26 26 0 0 1-32 0z" fill="#ff7a66"/><path d="M82 118h36v8H82z" fill="#fff"/></g>
    </svg>`;

  /* The reel: four scenes on the front page; in each one, pictures pop in one after another, then the next scene starts */
  let reelTimer = null;
  /* 소개 banner: the key sentences take turns; the banner colour, highlight and the disc behind Gerry and Penny change with each */
  let kbTimer = null;
  function startKeyBanner() {
    clearTimeout(kbTimer);
    const el = document.getElementById('kb'); if (!el) return;
    const sets = [...el.querySelectorAll('.kb-h, .kb-sub')].map(x => [...x.querySelectorAll('.kb-line')]), ds = [...el.querySelectorAll('.kb-dots button')];
    let i = +(new URLSearchParams(location.hash.split('?')[1] || '').get('k') || 0) % 3;   // #/about?k=1 opens on the second sentence
    const show = () => { sets.forEach(ls => ls.forEach((x, k) => x.classList.toggle('on', k === i))); ds.forEach((x, k) => x.classList.toggle('on', k === i)); el.dataset.k = i; };
    // it moves by itself every 5.2 s; after the reader goes back or forth it waits 12 s, so there is time to read
    const wait = ms => { clearTimeout(kbTimer); kbTimer = setTimeout(() => { if (!document.body.contains(el)) return; go((i + 1) % 3, false); }, ms); };
    const go = (n, byHand) => {
      if (n === i) return wait(byHand ? 12000 : 5200);
      el.classList.add('swap');                                   // fade the words out, change sentence and layout, fade back in
      setTimeout(() => { i = n; show(); el.classList.remove('swap'); }, byHand ? 220 : 420);
      wait(byHand ? 12000 : 5200);
    };
    ds.forEach((b, k) => b.onclick = () => go(k, true));
    el.querySelectorAll('[data-kbdir]').forEach(b => b.onclick = () => go((i + +b.dataset.kbdir + 3) % 3, true));
    let x0 = null;                                                // swipe on a phone
    el.ontouchstart = e => { x0 = e.touches[0].clientX; };
    el.ontouchend = e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 48) go((i + (dx < 0 ? 1 : -1) + 3) % 3, true); };
    show(); wait(5200);
  }

  /* Gerry and Penny talking (their real idle / talk / blink frames), used beside "Ask a teacher near you" */
  const friendFace = who => `<span class="ff ff-${who}">${['idle', 'talk', 'blink'].map(f => `<img class="ff-${f}" src="assets/friends/${who}-${f}.webp" alt="">`).join('')}</span>`;
  const friendsTalk = () => `<div class="ffs" aria-hidden="true">${friendFace('gerry')}${friendFace('penny')}</div>`;

  /* Teaser clip (storyboard approved 2026-11-11). Each scene is a full-width colour with one idea; its parts carry class "tz" and an order
     number (--i) and arrive one after another while the scene is showing. Timing lives in TEASER_MS and in the .tz rules in app.css. */
  const TEASER_MS = 4300;
  const reel = () => {
    const tz = (kind, i, style, html) => `<div class="tz tz-${kind}" style="--i:${i};${style}">${html}</div>`;
    const img = src => `<img src="${src}" alt="">`;
    // a photo that moves: a short silent clip, with the still photo shown until it loads (clips in assets/photos/video, made with Grok)
    const vid = (name, ratio) => `<video src="assets/photos/video/${name}.mp4" poster="assets/photos/${name}.webp" style="aspect-ratio:${ratio}" muted loop playsinline preload="auto"></video>`;
    const sheetLive = (src, key) => `<div class="tz-sheet"><img src="${src}" alt="">${((window.TZ_OVER || {})[key] || {}).over || ''}</div>`;
    const lines = (ko, en, i0, style = '') => `<div class="tz-big" style="${style}">${L(ko, en).map((t, k) => `<span class="tz tz-up" style="--i:${i0 + k}">${t}</span>`).join('')}</div>`;
    const SC = [
      ['#ffe45c', '<i class="tzbg tzbg-dots"></i><i class="tz tz-spark" style="--i:6;right:9%;top:10%"></i><i class="tz tz-spark" style="--i:7;right:36%;top:16%"></i><i class="tz tz-spark" style="--i:8;right:7%;bottom:14%"></i>' + lines(['책으로', '상상하고'], ['Imagine', 'with a book'], 0) +
        tz('drop', 3, 'right:13%;top:8%;height:84%;--r:5deg', img('assets/covers/rb-b8-front.webp'))],
      ['#151e4b', '<i class="tzbg tzbg-dots light"></i>' + tz('pop', 0, 'left:7%;top:17%;height:62%;--r:-7deg', img('assets/gbbook/b8-2/1.webp')) + tz('pop', 2, 'left:29%;top:23%;height:62%;--r:3deg', img('assets/gbbook/b8-2/2.webp')) +
        tz('pop', 4, 'left:51%;top:15%;height:62%;--r:-3deg', img('assets/gbbook/b8-3/1.webp')) + tz('pop', 6, 'left:73%;top:23%;height:62%;--r:6deg', img('assets/gbbook/b8-4/2.webp'))],
      ['#9be3dc', '<svg class="tzbg tzbg-strokes" viewBox="0 0 1200 520" preserveAspectRatio="none"><path pathLength="1" d="M-20 150 C 220 40, 420 250, 700 120 S 1100 60, 1230 170"/><path pathLength="1" d="M-20 330 C 260 240, 480 430, 760 310 S 1080 250, 1230 360"/><path pathLength="1" d="M-20 470 C 300 400, 520 520, 820 440 S 1100 430, 1230 480"/></svg>' + lines(['그림으로', '표현하며'], ['Express it', 'in a picture'], 0) +
        tz('slide', 3, 'right:5%;top:9%;width:46%;--r:3deg', sheetLive('assets/worksheets/ees-park-ranger-1.png', 'hello')), (window.TZ_OVER || {}).hello],
      ['#ff9f8c', '<i class="tzbg tzbg-rules"></i>' + lines(['글로 생각을', '완성하다'], ['Complete it', 'in writing'], 0) +
        tz('slide', 3, 'right:5%;top:9%;width:46%;--r:-3deg', sheetLive('assets/worksheets/ees-park-ranger-2.png', 'protect')), (window.TZ_OVER || {}).protect],
      ['#f6e8cc', '<i class="tzbg tzbg-rounds"><b></b><b></b><b></b></i>' + tz('pop', 0, 'left:4%;top:8%;height:82%;--r:-4deg', vid('block-tower', '768 / 1168')) + tz('pop', 2, 'left:24%;top:11%;height:58%;--r:3deg', vid('baker', '1 / 1')) +
        tz('pop', 4, 'left:37%;bottom:7%;height:42%;--r:-2deg', vid('farmer', '1168 / 768')) + lines(['놀면서', '배워요'], ['Learning', 'by doing'], 6, 'left:auto;right:5%;text-align:right'), { ms: 7800 }],
      ['#151e4b', '<i class="tzbg tzbg-dots light"></i>' + `<div class="tz-chips">${['start-pbl.png', 'lets-go-readers.png', 'fresh-math.png', 'gb-magic-library.webp', 'math-lab.png', 'logic-essay.png'].map((f, k) => `<div class="tz tz-chip" style="--i:${k}">${img('assets/logos/' + f)}</div>`).join('')}</div>
        <div class="tz tz-up tz-slogan" style="--i:8">Listen More, Understand More, Speak Naturally.</div>`]
    ];
    return `<section class="reel teaser" id="reel" aria-label="${L('GPEIS 한눈에 보기', 'GPEIS at a glance')}">
      ${SC.map(([bg, html, live], k) => `<div class="scene-r ${k ? '' : 'on'}" data-ms="${(live && live.ms) || TEASER_MS}" style="background:${bg}"><div class="tz-in ${bg === '#151e4b' ? 'dark' : ''}">${html}</div></div>`).join('')}
      <div class="reel-dots">${SC.map((x, k) => `<button data-reel="${k}" class="${k ? '' : 'on'}" aria-label="${k + 1}"></button>`).join('')}</div>
    </section>`;
  };
  function startReel() {
    clearTimeout(reelTimer);
    const el = document.getElementById('reel'); if (!el) return;
    const scenes = [...el.querySelectorAll('.scene-r')], dots = [...el.querySelectorAll('[data-reel]')];
    let i = 0;
    const show = n => { i = n; scenes.forEach((sc, k) => sc.classList.toggle('on', k === n)); el.classList.toggle('on-dark', !!scenes[n].querySelector('.tz-in.dark')); dots.forEach((b, k) => b.classList.toggle('on', k === n));
      scenes.forEach((sc, k) => sc.querySelectorAll('video').forEach(v => { if (k === n) { try { v.currentTime = 0; } catch (e) {} } else v.pause(); }));
      playNow(); setTimeout(playNow, 600); };
    // the clips of the scene on show: start them, and start them again whenever the teaser scrolls back into view (browsers pause silent clips that are off screen)
    const playNow = () => scenes[i].querySelectorAll('video').forEach(v => { if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) playNow(); }), { threshold: .15 }).observe(el);
    const run = () => { clearTimeout(reelTimer); reelTimer = setTimeout(() => { if (!document.body.contains(el)) return; show((i + 1) % scenes.length); run(); }, +scenes[i].dataset.ms || TEASER_MS); };
    dots.forEach((b, k) => b.onclick = () => { show(k); run(); });
    const first = +(new URLSearchParams(location.hash.split('?')[1] || '').get('scene') || 0); if (first) show(first % scenes.length);
    run();
  }

  /* Moving picture for the front page: an open book with things to learn rising out of it (original drawing) */
  const heroScene = () => `<div class="scene" aria-hidden="true"><svg viewBox="0 0 420 380">
      <g class="mv mv-spin"><circle cx="338" cy="70" r="30" fill="var(--hl-y)"/><path d="M338 22v-14M338 132v-14M290 70h-14M400 70h-14M304 36l-10-10M382 114l-10-10M304 104l-10 10M382 26l-10 10" stroke="var(--hl-y)" stroke-width="7" stroke-linecap="round"/></g>
      <g class="mv mv-rise"><rect x="60" y="150" width="62" height="62" rx="14" fill="var(--c-pbl)"/><text x="91" y="196" font-size="44" fill="#fff" font-family="Jost,sans-serif" font-weight="600" text-anchor="middle">A</text></g>
      <g class="mv mv-rise d2"><circle cx="212" cy="96" r="36" fill="var(--hl-g)"/><text x="212" y="112" font-size="44" fill="var(--ink)" font-family="Jost,sans-serif" font-weight="600" text-anchor="middle">3</text></g>
      <g class="mv mv-rise d3"><path d="M286 210l44-64 44 64z" fill="var(--hl-b)"/></g>
      <g class="mv mv-rise d4"><path d="M150 60l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z" fill="var(--hl-p)"/></g>
      <g class="mv mv-rise d5"><path d="M118 96c-30 2-40-16-38-32 20-4 38 8 38 32z" fill="var(--c-fm)"/></g>
      <g class="mv mv-float"><path d="M250 150h70a12 12 0 0 1 12 12v26a12 12 0 0 1-12 12h-36l-18 16v-16h-16a12 12 0 0 1-12-12v-26a12 12 0 0 1 12-12z" fill="#fff"/><circle cx="266" cy="175" r="5" fill="var(--c-pbl)"/><circle cx="286" cy="175" r="5" fill="var(--c-lgr)"/><circle cx="306" cy="175" r="5" fill="var(--c-fm)"/></g>
      <g class="mv mv-tilt"><path d="M210 262c-40-26-98-26-142-10v112c44-16 102-16 142 10z" fill="#fff"/><path d="M210 262c40-26 98-26 142-10v112c-44-16-102-16-142 10z" fill="var(--hl-y)"/><path d="M210 262v112" stroke="var(--ink)" stroke-width="7"/><path d="M96 284c28-6 60-4 88 8M96 310c28-6 60-4 88 8" stroke="#c9cfe6" stroke-width="6" stroke-linecap="round" fill="none"/></g>
    </svg></div>`;

  /* Activities page: pictures of children doing the activities from all GP programmes.
     Pictures live in assets/activities/<id>.webp (AI-made stand-ins until GP has real photos). */
  const ACTS = [
    { g: 'GB Magic Library', c: 'var(--c-gb)', items: [
      { id: 'read-together', t: ['이야기책 함께 읽기', 'Reading a storybook together'], s: ['읽고, 질문하고, 생각을 나눠요.', 'Read, ask questions and share ideas.'] },
      { id: 'make-a-book', t: ['나만의 책 만들기', 'Making my own book'], s: ['이야기를 그림과 글로 다시 만들어요.', 'Retell the story in pictures and words.'] },
      { id: 'book-outdoors', t: ['책과 함께 밖으로', 'Books go outdoors'], s: ['이야기 속 자연을 밖에서 직접 만나요.', 'Meet the nature from the story outside.'] } ] },
    { g: 'Let’s Go Readers', c: 'var(--c-lgr)', items: [
      { id: 'letter-sounds', t: ['소리와 글자 놀이', 'Letters and sounds'], s: ['글자 카드로 소리를 듣고 말해요.', 'Hear and say sounds with letter cards.'] },
      { id: 'letter-hop', t: ['글자 뛰기', 'Letter hop'], s: ['밖에서 뛰면서 낱말을 읽어요.', 'Jump from letter to letter and read the word.'] } ] },
    { g: 'Fresh Math', c: 'var(--c-fm)', items: [
      { id: 'forest-counting', t: ['숲에서 수 세기', 'Counting in the forest'], s: ['솔방울과 나뭇가지로 세고 묶어요.', 'Count and bundle pine cones and sticks.'] },
      { id: 'tangram', t: ['칠교 퍼즐', 'Tangram puzzles'], s: ['일곱 조각으로 동물을 만들어요.', 'Make animals from seven pieces.'] } ] },
    { g: 'Start PBL', c: 'var(--c-pbl)', items: [
      { id: 'build-project', t: ['함께 만드는 프로젝트', 'Building a project together'], s: ['하나의 주제를 친구들과 만들어 봐요.', 'Build one big theme with friends.'] },
      { id: 'nature-explorers', t: ['자연 탐험', 'Nature explorers'], s: ['돋보기로 관찰하고 영어로 말해요.', 'Look closely and talk about it in English.'] } ] },
    { g: 'EES · ELS', c: 'var(--c-le)', items: [
      { id: 'draw-and-write', t: ['그리고 쓰기', 'Draw and write'], s: ['책에서 배운 문장을 그림과 글로 남겨요.', 'Draw and write the sentences from the book.'] },
      { id: 'learn-at-home', t: ['집에서 이어 배우기', 'Learning at home'], s: ['태블릿으로 가족과 함께 복습해요.', 'Go over it again on a tablet with family.'] } ] }
  ];
  const actCard = (a, c) => `<figure class="act-card" style="--ac:${c}"><div class="act-photo"><img src="assets/activities/${a.id}.webp" alt="${L(a.t[0], a.t[1])}" loading="lazy" onerror="this.remove()"></div><figcaption><b>${L(a.t[0], a.t[1])}</b><span>${L(a.s[0], a.s[1])}</span></figcaption></figure>`;
  const GALLERY = [
    ['hands-sticks', 'Fresh Math'], ['toys', 'GP Friends'], ['handstand', 'Start PBL'], ['book-face', 'GB Magic Library'], ['hands-chalk', 'Let’s Go Readers'], ['park-ranger', 'EES'], ['number-steps', 'Fresh Math'], ['felt-balls', 'Fresh Math'], ['letter-s', 'Let’s Go Readers'], ['block-tower', 'Start PBL'], ['forest-sticks', 'Fresh Math'],
    ['baker', 'EES'], ['book-owl', 'GB Magic Library'], ['letter-hop', 'Let’s Go Readers'], ['farmer', 'EES'], ['tablet', 'GB Magic Library'],
    ['athlete', 'EES'], ['workbook-peek', 'GB Magic Library'], ['forest-counting', 'Fresh Math'], ['cave-explorer', 'EES'], ['make-a-book', 'GB Magic Library'],
    ['pet-groomer', 'EES'], ['book-frog', 'GB Magic Library'],
    ['doctor', 'Start PBL'], ['moon', 'GB Magic Library'], ['float-or-sink', 'GB Magic Library'], ['body-play', 'Start PBL'], ['artist', 'EES']
  ];
  function activities() {
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap acts">
      <section class="acts-head">
        <h1>${L('<mark class="hl-y">놀면서</mark> 배워요', 'Learning by <mark class="hl-y">doing</mark>')}</h1>
        <p class="acts-line">${L('<mark class="k1">영어</mark>로 세상을 만나고, <mark class="k2">놀이</mark>로 생각을 키우며, 말과 <mark class="k3">표현</mark>으로 채워 가는 아이들의 행복한 성장일기.', 'Meeting the world in <mark class="k1">English</mark>, growing thinking through <mark class="k2">play</mark>, filled with words and <mark class="k3">expression</mark>: a happy growth diary.')}</p>
      </section>
      <div class="gal">${GALLERY.map(([id, prog]) => `<figure class="gal-item"><img src="assets/photos/${id}.webp" alt="${prog}" onerror="this.parentNode.remove()"></figure>`).join('')}</div>
      <p class="note">${L('샘플: 사진은 실제 GP 학생이 아니라 AI로 만든 예시예요. 실제 사진이 준비되면 바꿔요.', 'Sample: these pictures are AI-made examples, not real GP students. They will be replaced when real photos are ready.')}</p>
    </main>${foot()}`;
    bindCommon();
  }

  /* ---------- GP FRIENDS (added 8 Dec 2026): neighbourhood small-group classes with home visits.
     Its screens are the GP FRIENDS mock in friends/ (a copy of platform/gp-friends/demo), shown inside the parent, teacher
     and GP staff areas with the same login. ?embed=1 hides its own sample bar and log-ins. Korean only inside. ---------- */
  const gpfFrame = (as, hash, extra = '', h = 820) => `<iframe class="gpf-frame" style="height:${h}px" title="GP FRIENDS" src="friends/index.html?embed=1&as=${as}&lang=${as === 'admin' ? 'ko' : lang}${extra}#${hash}"></iframe>`;   // 14 Dec: parent and teacher screens follow the platform language; GP FRIENDS 관리자 is Korean only for now
  const gpfParentExtra = fam => fam ? `&name=${encodeURIComponent(fam.name)}&kid=${encodeURIComponent(fam.children[0].name)}` : '';
  const GPF_PRICE = [[1, 100000], [2, 140000], [3, 180000], [4, 200000]];
  async function friendsPage(sub) {
    const s = API.session();
    const isParent = s && s.role === 'parent';
    if (sub === 'apply') {
      $app.innerHTML = topbar(authNav()) + `<main class="wrap gpf-in"><a class="dim" href="#/friends">← GP FRIENDS</a>
        <h1>${L('GP FRIENDS 선생님 지원', 'Teach with GP FRIENDS')}</h1><p class="sub">${L('과목과 나이만 고르면 돼요. 어떤 GP 프로그램을 맡을지는 면접·교육 후 GP가 정해요.', 'Choose subjects and ages. GP decides which GP programme you teach after the interview and training.')}</p>
        ${gpfFrame('teacher', '/t/apply', '', 860)}</main>${foot()}`;
      bindCommon(); return;
    }
    if (sub === 'find') {
      if (!isParent) { toast(L('GPEIS 계정으로 로그인하면 우리 동네 수업을 볼 수 있어요', 'Log in with your GPEIS account to see classes near you')); location.hash = '#/login'; return; }
      const fam = await API.family();
      $app.innerHTML = topbar(authNav()) + `<main class="wrap gpf-in"><a class="dim" href="#/friends">← GP FRIENDS</a>
        <h1>${L('우리 동네 수업 찾기', 'Find a class near you')}</h1><p class="sub">${L(`${esc(fam.name)}님 GPEIS 계정으로 들어왔어요. 따로 가입하지 않아요.`, `You're in with ${esc(fam.name)}'s GPEIS account. No second sign-up.`)}</p>
        ${gpfFrame('parent', '/p', gpfParentExtra(fam))}</main>${foot()}`;
      bindCommon(); return;
    }
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap gpf-page">
      <section class="gpf-hero">
        <div><span class="eyebrow">GP FRIENDS · ${L('송파구부터 시작', 'Starting in Songpa-gu')}</span>
          <h1>${L('<mark class="hl-y">우리 동네</mark> 친구와<br>함께 배워요', 'Learn with<br>friends <mark class="hl-y">next door</mark>')}</h1>
          <p>${L('같은 동네, 비슷한 나이의 아이 1~4명이 검증된 GP 선생님과 소그룹으로 만나요. 선생님이 친구 집으로 찾아가요.', 'One to four children of a similar age from the same neighbourhood meet a checked GP teacher. The teacher comes to a friend\'s home.')}</p>
          <div class="form-row"><a class="btn primary big" href="#/friends/find">${L('우리 동네 수업 찾기', 'Find a class near you')}</a><a class="btn big" href="#/friends/apply">${L('선생님 지원', 'Teach with us')}</a></div>
          ${isParent ? '' : `<p class="dim" style="font-size:13px;margin-top:10px">${L('GPEIS 계정 하나로 프로그램 구독과 GP FRIENDS를 함께 써요.', 'One GPEIS account for programme subscriptions and GP FRIENDS.')}</p>`}
        </div>
        <div class="gpf-pics"><img src="assets/friends/pose1.webp" alt=""></div>
      </section>
      <section class="gpf-steps">${[[L('동네 고르기', 'Pick your area'), L('정확한 주소 대신 동네만 골라요', 'Only your neighbourhood, never a full address')], [L('수업 신청', 'Sign up'), L('모집 중인 반에 신청하거나, 원하는 수업을 희망 등록해요', 'Join an open class, or tell us the class you want')], [L('인원이 모이면 확정', 'Confirmed when it fills'), L('GP가 정한 최소 인원이 모이면 알림톡으로 알려드려요', 'When GP\'s minimum is reached, a KakaoTalk notice tells you')], [L('선생님 방문', 'The teacher visits'), L('주 1회 1시간, 출발하면 알림이 와요', 'Once a week for an hour, with an "on the way" notice')]].map(([t, d], i) => `<div class="gpf-step"><b>${i + 1}</b><h3>${t}</h3><p>${d}</p></div>`).join('')}</section>
      <section class="gpf-two">
        <div class="panel"><h2>${L('함께할수록 내려가는 수업료', 'The more friends, the lower the fee')}</h2>
          <table><tr><th>${L('인원', 'Group')}</th><th class="num">${L('반 전체 · 1시간', 'Whole group · 1 hour')}</th><th class="num">${L('아이당', 'Per child')}</th></tr>
          ${GPF_PRICE.map(([n, p]) => `<tr><td>1 : ${n}</td><td class="num">${won(p)}</td><td class="num"><b>${won(p / n)}</b></td></tr>`).join('')}</table>
          <p class="note">${L('교재는 아이당 월 ₩35,000 별도 · 첫 달은 계좌 이체, 카드 결제는 나중에 (샘플 금액)', 'Books ₩35,000 per child per month · bank transfer at first, card later (sample prices)')}</p></div>
        <div class="panel"><h2>${L('안심할 수 있게', 'Safe by design')}</h2>
          <ul class="gpf-safe"><li>${L('선생님은 서류 확인, 면접·시범 수업, 성범죄·아동학대 경력 조회를 거쳐 GP가 승인해요', 'Every teacher is approved by GP after a document check, an interview and sample lesson, and a criminal-record check')}</li>
          <li>${L('학부모끼리, 선생님과 학부모 사이에 전화번호가 보이지 않아요', 'No phone numbers are shown between parents or to teachers')}</li>
          <li>${L('선생님과 보호자는 직접 채팅하지 않아요. 보호자는 GP와 1:1 채팅으로 이야기해요', 'Teachers and parents do not chat directly. Parents talk to GP in a 1:1 chat')}</li>
          <li>${L('수업 장소 주소는 수업 날에만 담당 선생님에게 보여요', 'The lesson address is shown only to the teacher, only on lesson day')}</li></ul></div>
      </section>
    </main>${foot()}`;
    bindCommon();
  }

  const foot = () => `<footer class="foot"><div class="wrap">
      <div class="foot-main">
        <div><a class="logo" href="#/">${LOGO_DOTS}GPEIS</a>
          <p>Listen More, Understand More, Speak Naturally.</p></div>
        <nav aria-label="${L('바닥 메뉴', 'Footer')}"><a href="#/about">${L('GPEIS 소개', 'About GPEIS')}</a><a href="#/books">${L('책', 'Books')}</a><a href="#/activities">${L('활동', 'Activities')}</a><a href="#/friends">GP FRIENDS</a><a href="#/consult">${L('GP INSIGHT 상담', 'Ask GP INSIGHT')}</a><a href="#/school-login">${L('기관·선생님 로그인', 'School & teacher log-in')}</a><a href="#/app">${L('홈 화면에 추가하기', 'Add to home screen')}</a></nav>
      </div>
      <p class="foot-legal">${L('상호 (예시) · 대표 OOO · 사업자등록번호 000-00-00000 · 통신판매업 신고 제0000-서울-0000호 · 주소 · 고객센터 · 이용약관 · 개인정보 처리방침 · 환불 정책. 결제 회사가 사이트를 심사할 때 이 정보가 모두 보여야 해요. (샘플)',
        'Company name (example) · CEO OOO · Business no. 000-00-00000 · Online sales reg. no. 0000-Seoul-0000 · Address · Customer service · Terms · Privacy notice · Refund policy. The payment company checks that all of this is visible before it approves the site. (sample)')}</p>
    </div>
    <svg class="foot-art" viewBox="0 0 420 220" aria-hidden="true"><circle cx="330" cy="150" r="80" fill="var(--hl-y)"/><path d="M150 220l70-120 70 120z" fill="var(--hl-p)"/><rect x="40" y="130" width="90" height="90" rx="18" fill="var(--hl-b)"/><circle cx="238" cy="62" r="26" fill="var(--hl-g)"/></svg>
  </footer>`;

  /* ---------- GPFIS 맛보기 (21 Nov 2026): the kids' site is live, so the GPFIS sample buttons open it in a new tab.
     Story Street is the front door; Fresh Math and Let's Go Readers open their own worlds inside it. (gpfis-site/tools/publish.cjs) ---------- */
  const GPFIS_LIVE = 'https://gp-eis.github.io/gpfis-kids/';
  /* FOR NOW (user, 24 Nov 2026): every GPFIS 맛보기 opens with WEEK 1 ALREADY FINISHED (the demo child: drawings, books,
     recordings, reports), by going through the kids' site's quiet entrance demo/fill.html?go=sample.
     TO REVERT when she says so: set GPFIS_DEMO to false. Nothing else needs changing. */
  const GPFIS_DEMO = true;
  const gpfisTo = to => GPFIS_DEMO ? GPFIS_LIVE + 'demo/fill.html?go=sample' + (to ? '&to=' + encodeURIComponent(to) : '') : GPFIS_LIVE + (to || '');
  const GPFIS_HOME = gpfisTo('');
  const GPFIS_SAMPLE = { math: gpfisTo('fm/index.html'), phonics: gpfisTo('lgr/kingdom.html'), pbl: gpfisTo('pbl/index.html') };
  const PROG_URL = { ...GPFIS_SAMPLE, library: 'https://gp-eis.github.io/gb-magic-library/' };   // the real programme sites

  /* ---------- 2027년 1월 OPEN: what every 맛보기 shows until the programmes open (boss, 19 Nov 2026) ---------- */
  /* Play Kinder Speaking Book (boss, 24 Nov 2026): like Start PBL's Speech Book. Each activity = one spread:
     left the real Park Ranger worksheet page, right the recording page (choose a word, say the sentence, words turn
     green as they are heard, 1-3 stars, hear your own voice). Recordings stay in this browser only (sample). */
  const KB = [
    { src: 1, half: 'r', title: 'Now you!', q: "What's your job?", say: 'I am ___.', choices: ['a park ranger', 'a baker', 'a farmer'] },
    { src: 2, half: 'r', title: 'What do you protect?', q: 'What do you protect?', say: 'I protect the ___.', choices: ['trees', 'animals', 'rivers'] },
    { src: 3, half: 'r', title: 'What can we see?', q: 'What can we see in the park?', say: 'We can see ___.', choices: ['animals', 'rivers', 'forests'] },
    { src: 4, half: 'l', title: 'Let’s protect the forests.', q: 'What do park rangers do?', say: 'Let’s protect the forests.' },
    { src: 5, half: 'l', title: 'What is a national park?', q: 'What is a national park?', say: 'It is a protected place.' },
    { src: 6, half: 'r', title: 'Look at the animals!', q: 'What animal do you see?', say: 'I see ___.', choices: ['a monkey', 'a giraffe', 'an elephant', 'a lion'] }];
  const kbPage = a => `background-image:url(assets/worksheets/ees-park-ranger-${a.src}.png);background-position:${a.half === 'r' ? '100%' : '0'} 0`;
  const kbState = KB.map(a => ({ pick: a.choices ? a.choices[0] : '', stars: 0 }));
  const kbWords = s => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z ]/g, ' ').split(/\s+/).filter(Boolean);
  function kinderBook(start) {
    // 30 Nov 2026 (boss): no speaking (too hard for the children); the right page is 듣고 쓰기 (listen and write), like
    // Let's Go Readers' dictation: press the horn, hear the worksheet's sentence, tap the word cards in order into the slots.
    let n = start;
    const ov = document.createElement('div'); ov.className = 'kb-ov'; document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    const close = () => { try { speechSynthesis.cancel(); } catch (e) {} ov.remove(); document.body.style.overflow = ''; };
    const sentence = i => KB[i].say.replace('___', KB[i].choices ? KB[i].choices[0] : '');
    const voice = () => { try { const v = speechSynthesis.getVoices().filter(x => /^en[-_]US/i.test(x.lang)); return v.find(x => /female|samantha|aria|jenny|zira|google us/i.test(x.name)) || v[0]; } catch (e) { return null; } };
    const speak = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.8; const v = voice(); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} };
    const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } if (b.join() === a.join() && b.length > 1) b.push(b.shift()); return b; };
    function draw() {
      const a = KB[n], st = kbState[n], words = sentence(n).split(' '), done = st.stars === 3;
      ov.innerHTML = `<div class="kb-book" role="dialog" aria-label="Activity Book">
        <button class="kb-x" aria-label="${L('닫기', 'Close')}">✕</button>
        <div class="kb-lp" style="${kbPage(a)}"></div>
        <div class="kb-rp">
          <p class="kb-n">${n + 1} / ${KB.length} · ${L('듣고 쓰기', 'Listen and write')}</p>
          <h3>${a.q}</h3>
          <div class="kb-row"><button class="kb-horn" aria-label="${L('듣기', 'Listen')}">🔊 ${L('듣기', 'Listen')}</button><p class="kb-msg">${done ? L('아주 잘했어요!', 'Great job!') : L('잘 듣고 순서대로 눌러요.', 'Listen, then tap the words in order.')}</p></div>
          <div class="kb-slots ${done ? 'done' : ''}">${words.map((w, i) => `<button class="kb-slot ${done ? 'in' : i ? '' : 'next'}">${done ? w : ''}</button>`).join('')}</div>
          <div class="kb-tiles">${done ? '' : shuffle(words.map((w, i) => i)).map(i => `<button class="kb-tile" data-i="${i}">${words[i]}</button>`).join('')}</div>
          <div class="kb-row"><div class="kb-stars">${[1, 2, 3].map(k => `<i class="${k <= st.stars ? 'on' : ''}">★</i>`).join('')}</div>${done ? `<button class="kb-again">↺ ${L('다시 하기', 'Again')}</button>` : ''}</div>
          <div class="kb-nav"><button class="kb-prev" ${n ? '' : 'disabled'}>‹ ${L('이전', 'Back')}</button>
            <span class="kb-dots">${KB.map((x, i) => `<i class="${i === n ? 'on' : kbState[i].stars ? 'done' : ''}"></i>`).join('')}</span>
            <button class="kb-next">${n < KB.length - 1 ? L('다음', 'Next') + ' ›' : L('다 했어요!', 'All done!')}</button></div>
        </div></div>`;
      ov.querySelector('.kb-x').onclick = close;
      ov.querySelector('.kb-prev').onclick = () => { n--; draw(); };
      ov.querySelector('.kb-next').onclick = () => { if (n < KB.length - 1) { n++; draw(); } else close(); };
      ov.querySelector('.kb-horn').onclick = () => speak(sentence(n));
      const ag = ov.querySelector('.kb-again'); if (ag) ag.onclick = () => { st.stars = 0; draw(); };
      let at = 0, miss = 0;
      const slots = ov.querySelectorAll('.kb-slot'), msg = ov.querySelector('.kb-msg');
      const say1 = w => speak(w.replace(/[.!?,]/g, ''));   // user 30 Nov: every card is heard, to help the children
      slots.forEach((sl, i) => sl.onclick = () => { if (sl.textContent) say1(words[i]); });
      ov.querySelectorAll('.kb-tile').forEach(t => t.onclick = () => {
        say1(t.textContent);
        if (+t.dataset.i !== at && words[+t.dataset.i] !== words[at]) {   // wrong word: shake and say the sentence again
          miss++; t.classList.remove('no'); void t.offsetWidth; t.classList.add('no'); msg.textContent = L('다시 들어 봐요!', 'Listen again!'); setTimeout(() => speak(sentence(n)), 900); return; }
        t.classList.add('used'); slots[at].textContent = words[at]; slots[at].className = 'kb-slot in'; at++;
        if (at < words.length) { slots[at].classList.add('next'); msg.textContent = L('잘했어요! 다음 단어는?', 'Good! What comes next?'); return; }
        st.stars = Math.max(st.stars, miss === 0 ? 3 : miss <= 2 ? 2 : 1);
        ov.querySelector('.kb-slots').classList.add('done'); msg.textContent = L('아주 잘했어요!', 'Great job!'); setTimeout(() => speak(sentence(n)), 800);
        ov.querySelectorAll('.kb-stars i').forEach((s, i) => s.classList.toggle('on', i < st.stars));
      });
      if (!done) setTimeout(() => speak(sentence(n)), 400);
    }
    draw();
  }
  /* Play Kinder 맛보기 (boss, 24 Nov 2026): three sample story videos; one big player, three pictures to switch */
  function kinderSample() {
    const V = [['Hide-and-Seek', 1], ['It’s Our Home, Too!', 2], ['Birdie’s Present', 3]];
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap ks">
      <div class="ks-head">${KLOGO}<span>${L('맛보기', 'Sample')}</span></div>
      <div class="ks-player"><video id="ksVideo" controls playsinline preload="metadata" poster="assets/kinder/sample-1.webp" src="assets/kinder/sample-1.mp4"></video></div>
      <div class="ks-list">${V.map(([t, n], i) => `<button class="ks-item ${i ? '' : 'on'}" data-v="${n}"><img src="assets/kinder/sample-${n}.webp" alt=""><b>${n}</b><span>${t}</span></button>`).join('')}</div>
      <section class="kb-sec">
        <h2>Activity Book <span>${L('Park Ranger 워크시트로 듣고 써 봐요', 'Listen and write with the Park Ranger worksheet')}</span></h2>
        <div class="kb-shelf">
          <button class="kb-cover" data-kb="0" aria-label="${L('Speaking Book 열기', 'Open the Speaking Book')}"><span>Park Ranger · Activity Book</span></button>
          <p class="kb-hint">${L('표지를 눌러 책을 열어요.', 'Tap the cover to open the book.')}</p>
        </div>
      </section>
    </main>${foot()}`;
    bindCommon();
    $app.querySelectorAll('[data-kb]').forEach(b => b.onclick = () => kinderBook(+b.dataset.kb));
    const vid = document.getElementById('ksVideo');
    $app.querySelectorAll('.ks-item').forEach(b => b.onclick = () => {
      $app.querySelectorAll('.ks-item').forEach(x => x.classList.toggle('on', x === b));
      vid.poster = `assets/kinder/sample-${b.dataset.v}.webp`; vid.src = `assets/kinder/sample-${b.dataset.v}.mp4`;
      vid.play().catch(() => {}); vid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  function openSoon(key) {
    if (key === 'kinder') return kinderSample();
    const sep = key === 'math-lab' || key === 'logic-essay';   // GPPIS opens in January 2028 (boss, 20 Nov; was September 2027)
    const logo = key === 'gpfis' ? `<div class="op-logos">${['pbl', 'phonics', 'math'].map(k => `<img src="${PROD_LOGO[k]}" alt="">`).join('')}</div>` : PROD_LOGO[key] ? `<img class="op-logo" src="${PROD_LOGO[key]}" alt="">` : '';
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap op">
      <section class="op-card">
        <div class="op-l">
          <span class="op-dots" aria-hidden="true">${LOGO_DOTS}</span>
          <p class="op-y">${sep ? 2028 : 2027}</p>
          <p class="op-m">${L('1월', 'January')}</p>
          <p class="op-open">OPEN</p>
        </div>
        <div class="op-r">
          ${logo}
          <h1>${sep ? L('2028년 1월 OPEN', 'OPEN in January 2028') : L('2027년 1월 OPEN', 'OPEN in January 2027')}</h1>
          <div class="op-btns"><a class="btn primary big" href="#/">${L('프로그램 둘러보기', 'See the programmes')}</a><a class="btn big" href="#/consult">${L('GP INSIGHT 상담', 'Ask GP INSIGHT')}</a></div>
        </div>
      </section>
    </main>${foot()}`;
    bindCommon();
  }

  /* ---------- Home-screen guide: how to add GPEIS to a phone or tablet ---------- */
  function appGuide() {
    const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
    const mine = `<span class="ag-mine">${L('지금 쓰는 기기', 'Your device')}</span>`;
    const steps = list => `<ol class="ag-steps">${list.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
    const share = '<svg class="ag-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4l4 4M6 11H5a1 1 0 00-1 1v8a1 1 0 001 1h14a1 1 0 001-1v-8a1 1 0 00-1-1h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const a = `<section class="panel ag-card ${android ? 'me' : ''}"><h2>Android ${android ? mine : ''}</h2><p class="ag-sub">${L('Chrome 브라우저', 'Chrome browser')}</p>
      ${steps([L('Chrome에서 GPEIS를 열어요.', 'Open GPEIS in Chrome.'), L('오른쪽 위 <b>⋮</b> 메뉴를 눌러요.', 'Tap the <b>⋮</b> menu at the top right.'), L('<b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 눌러요.', 'Tap <b>Add to Home screen</b> or <b>Install app</b>.'), L('<b>추가</b>(또는 <b>설치</b>)를 누르면 홈 화면에 아이콘이 생겨요.', 'Tap <b>Add</b> (or <b>Install</b>). The icon appears on your home screen.')])}
      <p class="ag-alt">${L('<b>삼성 인터넷</b>에서는 아래 <b>☰</b> 메뉴 → <b>현재 페이지 추가</b> → <b>홈 화면</b>을 눌러요.', 'In <b>Samsung Internet</b>: the <b>☰</b> menu at the bottom → <b>Add page to</b> → <b>Home screen</b>.')}</p></section>`;
    const i = `<section class="panel ag-card ${ios ? 'me' : ''}"><h2>iPhone · iPad ${ios ? mine : ''}</h2><p class="ag-sub">${L('Safari 브라우저', 'Safari browser')}</p>
      ${steps([L('Safari에서 GPEIS를 열어요.', 'Open GPEIS in Safari.'), L(`공유 버튼 ${share}을 눌러요.`, `Tap the Share button ${share}.`), L('아래로 내려 <b>홈 화면에 추가</b>를 눌러요.', 'Scroll down and tap <b>Add to Home Screen</b>.'), L('오른쪽 위 <b>추가</b>를 누르면 홈 화면에 아이콘이 생겨요.', 'Tap <b>Add</b> at the top right. The icon appears on your home screen.')])}
      <p class="ag-alt">${L('iPhone과 iPad에서는 <b>Safari</b>로 여는 것이 가장 확실해요.', 'On iPhone and iPad, <b>Safari</b> is the surest way.')}</p></section>`;
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap ag">
      <section class="ag-hero">
        <div><span class="eyebrow">${L('홈 화면에 추가', 'Add to home screen')}</span>
          <h1>${L('홈 화면에 GPEIS 추가하기', 'Put GPEIS on your home screen')}</h1>
          <p>${L('휴대폰이나 태블릿 홈 화면에 GPEIS 아이콘을 만들어 두면 앱처럼 한 번에 열 수 있어요. 앱 스토어에서 내려받을 필요가 없어요.', 'Add a GPEIS icon to the home screen of your phone or tablet and open it in one tap, like an app. Nothing to download from an app store.')}</p></div>
        <figure class="ag-icon"><img src="assets/icons/icon-192.png" alt="${L('GPEIS 아이콘', 'GPEIS icon')}" width="96" height="96"><figcaption>GPEIS</figcaption></figure>
      </section>
      <div class="ag-grid">${ios ? i + a : a + i}</div>
      <section class="panel ag-help"><h2>${L('잘 안 될 때', 'If it does not work')}</h2>
        <dl>
          <dt>${L('카카오톡이나 네이버 앱에서 링크를 열었어요', 'I opened the link inside KakaoTalk or Naver')}</dt><dd>${L('그 안에서는 추가할 수 없어요. 메뉴에서 <b>다른 브라우저로 열기</b>를 눌러 Chrome이나 Safari에서 다시 열어 주세요.', 'It cannot be added from there. Choose <b>Open in another browser</b> in the menu and open it in Chrome or Safari.')}</dd>
          <dt>${L('‘설치’를 눌러도 아이콘이 안 생겨요', 'I tapped Install but no icon appeared')}</dt><dd>${L('먼저 앱 목록에서 GPEIS를 찾아보세요. 없으면 <b>홈 화면에 추가</b>에서 <b>바로가기 만들기</b>를 골라 주세요.', 'Look for GPEIS in the full app list first. If it is not there, choose <b>Create shortcut</b> under <b>Add to Home screen</b>.')}</dd>
          <dt>${L('아이콘이 회색 바탕에 G로 보여요', 'The icon is a grey square with a G')}</dt><dd>${L('그 아이콘을 지우고, 사이트를 새로 고친 뒤 다시 추가해 주세요.', 'Delete that icon, refresh the site, then add it again.')}</dd>
          <dt>${L('메뉴에 ‘홈 화면에 추가’가 없어요', 'There is no Add to Home screen in the menu')}</dt><dd>${L('시크릿 모드에서는 추가할 수 없어요. 일반 탭에서 열어 주세요.', 'It cannot be added in a private tab. Open the site in a normal tab.')}</dd>
        </dl>
      </section>
    </main>${foot()}`;
    bindCommon();
  }

  /* ---------- Front door ---------- */
  async function home() {
    const s = API.session();
    const fam = s && s.role === 'parent' ? await API.family() : null;
    const owned = id => fam && fam.subs[id] && fam.subs[id].status !== 'ended';
    const EYE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>';
    // One programme: the card (clip, "see more" link, logo) and, under it, the price and buttons
    const cell = (cls, pic, logo, about, price, actions) => `
        <div class="pcell ${cls}">
          <article class="pcard ${cls}">
            <div class="pic">${pic}</div>
            <a class="pmore" href="#/books?p=${about}">${EYE}<span>${L('자세히 보기', 'See more')}</span></a>
            <div class="body"><h3>${logo}</h3></div>
          </article>
          ${price || actions ? `<div class="pbelow ${price ? '' : 'noprice'}">${price ? `<div class="price">${won(price)} <small>/ ${L('월', 'mo')}</small></div>` : ''}<div class="actions">${actions}</div></div>` : ''}
        </div>`;
    const ABOUT_OF = { library: 'p-gb', math: 'p-fm', phonics: 'p-lgr' };
    const buyCard = p => cell('stripe-' + art(p.id),
      (p.id === 'library' ? flipBook() : p.id === 'math' ? slideUp('fresh-math', ['contents-fresh-math', 1, 2, 3]) : p.id === 'phonics' ? readPan('phonics-reading-story', ['contents-lets-go-readers', 1, 2, 3]) : motif(PROD_MOTIF[p.id])) + (owned(p.id) ? `<span class="badge ok">${L('구독 중', 'Subscribed')}</span>` : ''),
      plogo(p.id, p.name), ABOUT_OF[p.id], p.id === 'library' ? p.price : 0,   // GPFIS cards show no price; the section heading carries it
      p.id !== 'library' ? '' :   // the GPFIS cards have no buttons of their own: one row above them serves the whole website
      (owned(p.id) ? `<a class="btn primary" href="#/play/${p.id}">${L('열기', 'Open')}</a>` : `<button class="btn primary" data-buy="${p.id}">${L('구독하기', 'Subscribe')}</button>`) +
      `<a class="btn" href="#/play/library?sample=1">${L('맛보기', 'Sample')}</a>`);   // GB Magic Library keeps its real sample   // GB Magic Library keeps its real sample
    const pblCard = () => cell('stripe-pbl', slideH(), plogo('pbl', 'Start PBL'), 'p-pbl', 0, '');
    const soonCard = (name) => { const key = name.toLowerCase().replace(/\s+/g, '-');
      return cell('stripe-soon soon-' + key, (name === 'Math Lab' ? counterRoll('math-art-lab', [1, 2, 3]) : padFlip(key, [1, 2, 4])), plogo(key, name), name === 'Math Lab' ? 'p-ml' : 'p-le', 50000,
        `<span class="badge muted open27">${L('2028년 1월 OPEN', 'OPEN January 2028')}</span>`); };
    const group = (code, name, cards, after = '', big = '', top = '') => `
      <section class="pgroup g-${code.toLowerCase()}" aria-label="${code}">
        <h2><b>${code}</b> ${big || `<span>${name}</span>`}${doodle('arrow', 'g-d')}</h2>${top}
        <div class="products">${cards.join('')}</div>${after}
      </section>`;
    // Kindergarten: its own section above GPFIS (boss, 14 Nov evening). The books partner schools already use; shown, not sold.
    const kinderBox = () => `<div class="pcell stripe-kinder">
          <article class="pcard stripe-kinder">
            <div class="pic"><div class="sh kslide" aria-hidden="true"><div class="sh-track">${[1, 2, 3, 4, 1].map(n => `<img src="assets/kinder/page-${n}.webp" alt="">`).join('')}</div></div></div>
            <a class="pmore" href="#/books?p=k-pbl">${EYE}<span>${L('자세히 보기', 'See more')}</span></a>
            <div class="body"><h3>${KLOGO}</h3></div>
          </article>
          <div class="pbelow noprice kbtns"><div class="actions"><button class="btn primary" id="kinderBuy">${L('구독하기', 'Subscribe')}</button><a class="btn" id="kinderTry" href="https://gp-friends.gpeishagwon.workers.dev/" target="_blank" rel="noopener">${L('맛보기', 'Sample')}</a></div></div>
        </div>`;
    // GB Kinder (user, 23 Dec 2026): GB's second programme, for kindergartens, ages 3-5, in class and at home. Its own website is
    // being made in Desktop/Claude/gb-kinder. Like the other cards it shows inside book pages, sliding (user, 23 Dec): The Best Gift
    // (Level A - 1) story pages 3-6 only, no activity pages (user, 23 Dec), Korean edition on the Korean site and English edition on the English site.
    const gbKinderBox = () => `<div class="pcell stripe-gbk">
          <article class="pcard stripe-gb stripe-gbk">
            <div class="pic"><div class="sh kslide gbk-slide" aria-hidden="true"><div class="sh-track">${[1, 2, 3, 4, 1].map(n => `<img src="assets/gbkinder/page-${lang === 'en' ? 'en' : 'ko'}-${n}.webp" alt="">`).join('')}</div></div></div>
            <div class="body"><h3 class="gbk-logo"><img src="assets/gbkinder/gb-mark-cream.png" alt="GB"><span>GB Kinder</span></h3></div>
          </article>
          <div class="pbelow noprice kbtns"><div class="actions"><button class="btn primary" id="gbKinderBuy">${L('구독하기', 'Subscribe')}</button><a class="btn" id="gbKinderTry" href="https://gp-eis.github.io/gb-kinder/" target="_blank" rel="noopener">${L('맛보기', 'Sample')}</a></div></div>
        </div>`;
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap">
      <section class="hero vibe-hero">
        <div>
          <span class="eyebrow">${L('창의사교력 GPFIS · 독서 GPGB · 글로벌 미래역량 GPPIS', 'Creative social skills GPFIS · Reading GPGB · Global future skills GPPIS')}</span>
          <h1>${L('<mark class="hl-y">듣는</mark> 영어가 달라야<br><mark class="hl-p">말하는</mark> 영어가 달라집니다.', '<mark class="hl-y">Listen</mark> more,<br><mark class="hl-b">understand</mark> more,<br><mark class="hl-p">speak</mark> naturally.')}</h1>
          <div class="form-row"><a class="btn primary big" href="#/about">${L('GPEIS 소개 보기', 'About GPEIS')}</a><a class="btn big" href="#/consult">${L('GP INSIGHT 상담', 'Ask a mentor')}</a></div>
        </div>
        ${heroBook()}
      </section>
      <section class="pgroup g-kindergarten" aria-label="Kindergarten">
        <h2><b>Kinder</b> <span>${L('유치부 프로그램 · 만 3–5세', 'Kindergarten programmes · ages 3–5')}</span>${doodle('arrow', 'g-d')}</h2>
        <div class="products">${kinderBox()}${gbKinderBox()}</div>
      </section>
      ${group('GPFIS', '', [pblCard(), buyCard(prod('phonics')), buyCard(prod('math'))], '', `<span>${L('창의사교력 프로그램', 'Creative social-skills programmes')}</span> <b class="g-price">₩50,000 <small>/ ${L('월', 'mo')}</small></b>`,
        `<div class="g-actions"><button class="btn primary" id="gpfisBuy">${L('구독하기', 'Subscribe')}</button><a class="btn" href="${GPFIS_HOME}" target="_blank" rel="noopener">${L('맛보기', 'Sample')}</a></div>`)}
      ${group('GPGB', L('독서 프로그램', 'Reading programme'), [buyCard(prod('library'))])}
      ${group('GPPIS', L('글로벌 미래역량 프로그램', 'Global future-skills programmes'), [soonCard('Math Lab', '매스 랩'), soonCard('Logic Essay', '로직 에세이')])}
      <div class="strip gpf-strip">
        <div class="gpf-strip-pics"><img src="assets/friends/pose2.webp" alt=""></div>
        <div><span class="eyebrow">GP FRIENDS</span><br><b>${L('우리 동네 친구와 함께 배워요', 'Learn with friends next door')}</b> <span class="dim">${L('1~4명 소그룹 · 검증된 GP 선생님이 집으로 찾아가요 · 송파구부터', '1-4 children · a checked GP teacher visits · starting in Songpa-gu')}</span></div>
        <a class="btn primary" href="#/friends" style="margin-left:auto">${L('우리 동네 수업 찾기', 'Find a class near you')}</a>
      </div>
      ${divider()}
      ${''/* The family bundle and group-purchase strip was taken out on 11 Nov 2026: pricing bundles and the school route are not planned yet. The checkout still understands "bundle". */}
      <div class="strip consult-strip">
        <img class="ask-pose" src="assets/friends/pose3.webp" alt="">
        <div><span class="eyebrow">GP INSIGHT</span><br><b>${L('우리 동네 GP INSIGHT에게 상담받기', 'Ask the GP INSIGHT near you')}</b> <span class="dim">${L('영어 교육의 모든 궁금증, 전문가와 함께 답을 찾아보세요!', 'Every question about English education: find the answer with an expert!')}</span></div>
        <a class="btn primary" href="#/consult" style="margin-left:auto">${L('상담 문의하기', 'Ask a question')}</a>
      </div>
      ${''/* The four points about how the platform works inside (what opens, child profiles, parent area, school version) were taken out on 11 Nov 2026: not for customers yet. */}
    </main>
    ${foot()}`;
    bindCommon(); startFlip(); startHeroBook();
    // for still pictures of the moving cards: #/?at=3.6 freezes their movements 3.6 seconds in
    const at = new URLSearchParams(location.hash.split('?')[1] || '').get('at');
    if (at) $app.querySelectorAll('.pm img, .pm-roll > div > div').forEach(e => { e.style.animationDelay = (parseFloat(getComputedStyle(e).animationDelay) || 0) - at + 's'; e.style.animationPlayState = 'paused'; });
    document.getElementById('gpfisBuy').onclick = () => toast(L('실제 사이트에서는 GPFIS(Start PBL · Let’s Go Readers · Fresh Math) 구독 결제로 이동해요', 'The real site goes to the GPFIS subscription (Start PBL, Let’s Go Readers and Fresh Math)'));
    // Play Kinder links: EES / ELS goes to the existing Wix site; the other two links are not ready yet (19 Nov 2026)
    { const kb = document.getElementById('kinderBuy'); if (kb) kb.onclick = () => toast(L('실제 사이트에서는 Play Kinder 구독 결제로 이동해요', 'The real site goes to the Play Kinder subscription')); }
    { const gb = document.getElementById('gbKinderBuy'); if (gb) gb.onclick = () => toast(L('실제 사이트에서는 GB Kinder 구독 결제로 이동해요', 'The real site goes to the GB Kinder subscription')); }
    // Play Kinder 맛보기 (user, 28 Dec 2026): opens https://gp-friends.gpeishagwon.workers.dev/ in a new tab instead of the old #/open?p=kinder sample videos
    // GB Kinder 맛보기 (user, 24 Dec 2026): the demo is live, so the button is a link to https://gp-eis.github.io/gb-kinder/ (new tab)
    $app.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
      if (!API.session() || API.session().role !== 'parent') { sessionStorage.setItem('gpdemo.after', b.dataset.buy); location.hash = '#/login'; return; }
      checkout(b.dataset.buy);
    });
  }

  /* ---------- Parent login ---------- */
  function login() {
    $app.innerHTML = topbar(`<a class="btn ghost" href="#/">← ${L('처음으로', 'Home')}</a>`) + `
    <main class="wrap"><div class="auth">
      <h1>${L('로그인 / 회원가입', 'Log in / Sign up')}</h1>
      <p>${L('부모님만 로그인해요. 아이는 로그인 없이 부모님 계정 안의 프로필로 들어와요.', 'Only parents log in. Children use a profile inside the parent\'s account, with no login.')}</p>
      <button class="social kakao" data-via="kakao">${L('카카오로 시작하기', 'Continue with Kakao')}</button>
      <button class="social naver" data-via="naver">${L('네이버로 시작하기', 'Continue with Naver')}</button>
      <button class="social google" data-via="google">${L('Google로 시작하기', 'Continue with Google')}</button>
      <div class="or">${L('또는', 'or')}</div>
      <button class="social email" data-via="email">${L('이메일로 시작하기', 'Continue with email')}</button>
      <p class="note">${L('샘플에서는 어느 버튼을 눌러도 예시 부모 계정(김지민 님)으로 들어가요. 실제 사이트에서는 카카오·네이버·구글 화면으로 이동해요.', 'In the sample, every button logs into the example parent account (김지민). The real site would go to the Kakao, Naver or Google screen.')}</p>
    </div></main>`;
    $app.querySelectorAll('[data-via]').forEach(b => b.onclick = async () => {
      b.disabled = true; b.textContent = L('로그인 중…', 'Logging in…');
      await API.login('parent', b.dataset.via);
      const after = sessionStorage.getItem('gpdemo.after'); sessionStorage.removeItem('gpdemo.after');
      location.hash = '#/family';
      if (after) setTimeout(() => checkout(after), 300);
    });
  }

  function schoolLogin() {
    $app.innerHTML = topbar(`<a class="btn ghost" href="#/">← ${L('처음으로', 'Home')}</a>`) + `
    <main class="wrap"><div class="auth">
      <h1>${L('기관·선생님 로그인', 'School & teacher log-in')}</h1>
      <p>${L('선생님 종류에 따라 들어가는 곳이 달라요.', 'Where you log in depends on which kind of teacher you are.')}</p>
      <div class="login-group"><h2>${L('기관', 'Schools')} <small>${L('계약한 유치원·학원의 원장님과 선생님 · 계정은 원장님이 초대', 'principals and teachers of partner schools · the principal sends the invitation')}</small></h2>
      <div class="demo-pick">
        <button data-role="admin"><b>${L('원장님으로 보기 (예시)', 'View as principal (example)')}</b><span>${L('해바라기 영어유치원 · 반, 선생님, 원생, 시간표, 이용권', '해바라기 영어유치원 · classes, teachers, children, timetable, licence')}</span></button>
        <button data-role="teacher"><b>${L('유치원 선생님으로 보기 (예시)', 'View as school teacher (example)')}</b><span>${L('이선생님 · 해바라기반 12명의 진도', '이선생님 · progress of 12 children in 해바라기반')}</span></button>
        <a class="btn" href="#/kid" style="justify-content:center">${L('아이 입장 화면 보기 (교실 태블릿)', 'Child log-in screen (classroom tablet)')}</a>
      </div></div>
      <div class="login-group"><h2>GP FRIENDS <small>${L('GP가 면접·확인 후 승인한 방문 수업 선생님 (프리랜서)', 'freelance home-visit teachers approved by GP after checks')}</small></h2>
      <div class="demo-pick">
        <button data-role="gpfteacher"><b>${L('GP FRIENDS 방문 선생님으로 보기 (예시)', 'View as GP FRIENDS teacher (example)')}</b><span>${L('Emily 선생님 · 오늘 수업, 출발, 출석, 시간표, 공지, 정산', 'Emily · today, on the way, attendance, timetable, notices, pay')}</span></button>
        <a class="btn" href="#/friends/apply" style="justify-content:center">${L('GP FRIENDS 선생님 지원하기', 'Apply to teach with GP FRIENDS')}</a>
      </div></div>
      <div class="login-group"><h2>GP INSIGHT <small>${L('지역 상담 선생님', 'regional counsellors')}</small></h2>
      <div class="demo-pick">
        <button data-role="counselor"><b>${L('상담 선생님으로 보기 (예시)', 'View as counsellor (example)')}</b><span>${L('윤선생님 · 서울 강남·서초·송파·강동 GP INSIGHT 문의에 답변', '윤선생님 · answers inquiries for 강남, 서초, 송파 and 강동 in Seoul')}</span></button>
      </div></div>
      <p class="note">${L('단체 구매 문의: 견적서 → 세금계산서 → 계좌이체. 2~4주 무료 체험반 가능 (예시).', 'Group purchase: quote → tax invoice → bank transfer. A 2-4 week free trial class is possible (example).')}</p>
    </div></main>`;
    $app.querySelectorAll('[data-role]').forEach(b => b.onclick = async () => { b.disabled = true; await API.login(b.dataset.role); location.hash = ROLE_HOME[b.dataset.role]; });
  }

  /* ---------- Checkout (pretend payment company window) ---------- */
  async function checkout(id) {
    const fam = await API.family();
    const items = id === 'bundle' ? P.filter(p => !(fam.subs[p.id] && fam.subs[p.id].status === 'active')) : [API.planOf(id) || prod(id)];
    if (!items.length) { toast(L('이미 모두 구독 중이에요', 'You already have all three')); return; }
    const total = id === 'bundle' ? Math.max(API.BUNDLE - P.filter(p => !items.includes(p)).reduce((a, p) => a + p.price, 0), 0) : items[0].price;
    modal(`
      <h2>${L('구독 시작하기', 'Start a subscription')}</h2>
      ${items.map(p => `<div class="sum"><span>${p.name} · ${L('월 구독', 'monthly')}</span><span>${won(p.price)}</span></div>`).join('')}
      ${id === 'bundle' ? `<div class="sum dim"><span>${L('가족 묶음 할인', 'Family bundle discount')}</span><span>-${won(items.reduce((a, p) => a + p.price, 0) - total)}</span></div>` : ''}
      <div class="sum"><span>${L('오늘 결제', 'Pay today')}</span><b>${won(total)}</b></div>
      <div class="methods" role="radiogroup" aria-label="${L('결제 수단', 'Payment method')}">
        <label><input type="radio" name="pm" value="신용카드 ****4321" checked> ${L('신용·체크카드', 'Credit or debit card')}</label>
        <label><input type="radio" name="pm" value="카카오페이"> ${L('카카오페이', 'Kakao Pay')}</label>
        <label><input type="radio" name="pm" value="네이버페이"> ${L('네이버페이', 'Naver Pay')}</label>
      </div>
      <div class="fine">
        <span>· ${L('매달 같은 날 자동 결제돼요. 다음 결제일 3일 전에 알림톡으로 알려 드려요.', 'Charged automatically on the same day each month. We send a KakaoTalk reminder 3 days before.')}</span>
        <span>· ${L('언제든 부모님 화면에서 해지할 수 있고, 해지해도 남은 기간까지 이용할 수 있어요.', 'Cancel any time in the parent area; it stays open until the paid period ends.')}</span>
        <span>· ${L('카드 번호는 결제 회사 화면에서만 입력해요. 우리 사이트에는 저장되지 않아요.', 'The card number is typed only in the payment company\'s window. Our site never stores it.')}</span>
      </div>
      <label class="switch"><input type="checkbox" id="agree"> ${L('위 내용과 이용약관·환불 정책에 동의해요', 'I agree to the above, the terms and the refund policy')}</label>
      <button class="btn primary big" id="pay" disabled>${L(`${won(total)} 결제하기 (샘플)`, `Pay ${won(total)} (sample)`)}</button>
      <button class="btn ghost" id="cancelPay">${L('취소', 'Cancel')}</button>
      <p class="note">${L('샘플이라 실제로 결제되지 않아요. 실제 사이트에서는 여기서 토스페이먼츠(또는 포트원) 결제창이 열려요.', 'Nothing is charged in the sample. On the real site, the Toss Payments (or PortOne) payment window opens here.')}</p>`);
    const pay = document.getElementById('pay');
    document.getElementById('agree').onchange = e => pay.disabled = !e.target.checked;
    document.getElementById('cancelPay').onclick = closeModal;
    pay.onclick = async () => {
      const method = document.querySelector('input[name=pm]:checked').value;
      modal(`<h2>${L('결제 중…', 'Paying…')}</h2><div class="spinner" aria-hidden="true"></div><p class="dim" style="text-align:center;margin:0">${L('결제 회사의 확인을 기다리고 있어요 (샘플)', 'Waiting for the payment company to confirm (sample)')}</p>`);
      for (const p of items) await API.subscribe(p.id, method);
      modal(`<h2>${L('구독이 시작됐어요', 'Your subscription has started')} 🎉</h2>
        <p style="margin:0">${L(`${items.map(p => `<b>${p.name}</b>`).join(', ')}이(가) 이제 열려요. 영수증은 부모님 화면 › 결제 내역에 있어요.`, `${items.map(p => `<b>${p.name}</b>`).join(', ')} is now open. The receipt is in Parent area › Payments.`)}</p>
        <button class="btn primary big" id="goPlay">${L('지금 열어 보기', 'Open it now')}</button>`);
      document.getElementById('goPlay').onclick = () => { closeModal(); location.hash = '#/family'; render(); };
    };
  }

  /* ---------- Parent: who's playing + products ---------- */
  let activeKid = null;
  async function family() {
    const fam = await API.family();
    if (!activeKid || !fam.children.find(c => c.id === activeKid)) activeKid = fam.children[0].id;
    const kid = fam.children.find(c => c.id === activeKid);
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap" style="padding-block:28px 48px;display:grid;gap:22px">
      <div><h1 style="font-size:26px">${L('누가 놀이할까요?', "Who's playing today?")}</h1></div>
      <div class="kids">${fam.children.map(c => `<button class="kid ${c.id === activeKid ? 'on' : ''}" data-kid="${c.id}"><img src="${face(c.face)}" alt=""><b>${esc(c.name)}</b></button>`).join('')}</div>
      ${API.PLANS.map(pl => { const ps = fam.subs[pl.id], on = ps && ps.status !== 'ended'; return `<section class="myplan">
        <h2>${pl.id === 'gpfis' ? `GPFIS <span>${L(pl.ko, pl.en)}</span>` : `GPGB <span>${L(pl.ko, pl.en)}</span>`}${on ? `<em class="badge ok">${L('구독 중', 'Subscribed')}</em>` : ''}</h2>
      <div class="grid3">${pl.parts.map(prod).map(p => {
        const open = on, ext = open && GPFIS_SAMPLE[p.id];
        return `<a class="tile ${open ? '' : 'locked'}" href="${ext || (open ? `#/play/${p.id}` : '#')}" ${ext ? 'target="_blank" rel="noopener"' : ''} data-tile="${pl.id}">
          ${artBox(p.id)}
          ${open ? '' : `<span class="badge lock lockmark">🔒 ${L('구독 전', 'Not subscribed')}</span>`}
          <div class="cap"><b>${p.name}</b>${open ? `<span class="prog" style="min-width:110px"><span class="bar ${art(p.id)}"><i style="width:${Math.round(kid.progress[p.id] / p.total * 100)}%"></i></span>${kid.progress[p.id]}/${p.total}${unit(p)}</span>` : `<span class="btn primary" style="padding:4px 12px">${L('구독하기', 'Subscribe')}</span>`}</div>
        </a>`; }).join('')}</div></section>`; }).join('')}
      <div class="panel" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:220px"><b>${L('부모님 화면', 'Parent area')}</b><br><span class="dim">${L('구독 관리, 결제 내역, 학습 리포트, 쿠폰, 가족 프로필, 개인정보 동의', 'Subscriptions, payments, learning reports, coupons, family profiles, privacy consent')}</span></div>
        <a class="btn" href="#/family/subs">${L('부모님 화면 열기', 'Open the parent area')} →</a>
      </div>
      <div class="panel gpf-panel" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
        <img src="assets/friends/pose2.webp" alt="" style="height:64px">
        <div style="flex:1;min-width:220px"><b>GP FRIENDS</b><br><span class="dim">${L('우리 동네 소그룹 수업 · 내 신청, 다음 수업, GP 채팅', 'Neighbourhood small groups · my sign-ups, next lesson, class chat')}</span></div>
        <a class="btn" href="#/friends/find">${L('수업 찾기', 'Find a class')}</a><a class="btn primary" href="#/family/friends">${L('내 GP FRIENDS 수업', 'My GP FRIENDS classes')} →</a>
      </div>
    </main>`;
    bindCommon();
    $app.querySelectorAll('[data-kid]').forEach(b => b.onclick = () => { activeKid = b.dataset.kid; family(); });
    $app.querySelectorAll('.tile.locked').forEach(a => a.onclick = e => { e.preventDefault(); checkout(a.dataset.tile); });
  }

  /* ---------- Parent area (behind a parent check, like GB) ---------- */
  function parentCheck(next) {
    const a = 6 + Math.floor(Math.random() * 3), b = 7 + Math.floor(Math.random() * 2), ans = a * b;
    const opts = [ans, ans + a, ans - b].sort(() => Math.random() - .5);
    modal(`<h2>${L('부모님 확인', 'Grown-ups only')}</h2><p style="margin:0">${a} × ${b} = ?</p>
      <div class="form-row">${opts.map(o => `<button class="btn big" data-ans="${o}">${o}</button>`).join('')}</div>
      <p class="note">${L('아이가 부모님 화면에 들어오지 않도록 묻는 질문이에요. 쿠폰과 결제는 이 뒤에만 보여요.', 'This keeps children out of the parent area. Coupons and payments are only shown behind it.')}</p>`);
    $modal.querySelectorAll('[data-ans]').forEach(btn => btn.onclick = () => {
      if (+btn.dataset.ans === ans) { parentOk = true; try { sessionStorage.setItem('gpdemo.parentOk', '1'); } catch (e) {} closeModal(); next(); }
      else { btn.disabled = true; toast(L('다시 골라 주세요', 'Try again')); }
    });
  }
  async function parentArea(tab) {
    if (!parentOk) { $app.innerHTML = topbar(authNav()) + `<div class="loading">${L('부모님 확인이 필요해요', 'A grown-up check is needed')}</div>`; bindCommon(); parentCheck(() => parentArea(tab)); return; }
    const fam = await API.family();
    const TABS = [['subs', L('구독 관리', 'Subscriptions')], ['billing', L('결제 내역', 'Payments')], ['reports', L('학습 리포트', 'Learning reports')], ['coupons', L('쿠폰', 'Coupons')], ['profiles', L('가족 프로필', 'Family profiles')], ['consults', L('상담 문의', 'My questions')], ['friends', L('GP FRIENDS 수업', 'GP FRIENDS classes')], ['privacy', L('개인정보·동의', 'Privacy and consent')]];
    const open = fam.coupons.filter(c => !c.used).length;
    const side = `<aside class="side"><div class="who"><b>${esc(fam.name)} ${L('님', '')}</b>${fam.login === 'kakao' ? L('카카오', 'Kakao') : fam.login} ${L('계정', 'account')} · ${esc(fam.email)}</div>
      ${TABS.map(([k, n]) => `<a href="#/family/${k}" class="${k === tab ? 'on' : ''}">${n}${k === 'coupons' && open ? ` <span class="badge warn">${open}</span>` : ''}</a>`).join('')}
      <a href="#/family">← ${L('아이 화면으로', 'Back to the children')}</a></aside>`;
    let body = '';
    if (tab === 'subs') {
      body = `<h1>${L('구독 관리', 'Subscriptions')}</h1><p class="sub">${L('상품마다 따로 구독하고 따로 해지할 수 있어요.', 'Each product is subscribed to and cancelled on its own.')}</p>
      <div class="panel scroll"><table><tr><th>${L('상품', 'Product')}</th><th>${L('상태', 'Status')}</th><th>${L('결제 수단', 'Method')}</th><th>${L('다음 결제일', 'Next payment')}</th><th class="num">${L('월 요금', 'Per month')}</th><th></th></tr>
      ${API.PLANS.map(p => { const s = fam.subs[p.id];
        if (!s) return `<tr><td><span class="chip ${p.id}">${p.name}</span></td><td><span class="badge muted">${L('구독 전', 'Not subscribed')}</span></td><td class="dim">-</td><td class="dim">-</td><td class="num">${won(p.price)}</td><td><button class="btn primary" data-buy="${p.id}">${L('구독하기', 'Subscribe')}</button></td></tr>`;
        return `<tr><td><span class="chip ${p.id}">${p.name}</span></td><td>${s.status === 'active' ? `<span class="badge ok">${L('구독 중', 'Active')}</span>` : `<span class="badge warn">${L('해지 예약', 'Cancelled, open until end')}</span>`}</td><td>${esc(dv(s.method))}</td><td>${s.status === 'active' ? s.next : L(s.next + '까지 이용', 'Open until ' + s.next)}</td><td class="num">${won(p.price)}</td>
          <td>${s.status === 'active' ? `<button class="btn" data-cancel="${p.id}">${L('해지', 'Cancel')}</button>` : `<button class="btn" data-resume="${p.id}">${L('다시 구독', 'Resume')}</button>`}</td></tr>`; }).join('')}
      </table></div>
      <p class="note">${L('해지 버튼은 가입 버튼만큼 쉽게 (전자상거래법). 해지해도 이미 낸 기간까지는 열려 있어요.', 'Cancelling must be as easy as signing up (e-commerce law). A cancelled product stays open until the paid period ends.')}</p>`;
    } else if (tab === 'billing') {
      body = `<h1>${L('결제 내역', 'Payments')}</h1><p class="sub">${L('카드 영수증은 결제 회사가 보내 드려요.', 'Card receipts come from the payment company.')}</p>
      <div class="panel scroll"><table><tr><th>${L('날짜', 'Date')}</th><th>${L('내용', 'Item')}</th><th>${L('결제 수단', 'Method')}</th><th class="num">${L('금액', 'Amount')}</th><th></th></tr>
      ${fam.receipts.map(r => `<tr><td>${r.date}</td><td>${esc(dv(r.item))}</td><td>${esc(dv(r.method))}</td><td class="num">${won(r.amount)}</td><td><button class="btn" data-receipt>${L('영수증', 'Receipt')}</button></td></tr>`).join('')}</table></div>`;
    } else if (tab === 'reports') {
      body = `<h1>${L('학습 리포트', 'Learning reports')}</h1><p class="sub">${L('이번 달 아이별·상품별 진도예요. 자세한 리포트는 각 상품 안의 부모님 화면에 있어요.', 'This month\'s progress per child and product. Detailed reports are in each product\'s own parent area.')}</p>
      <div class="grid2">${fam.children.map(c => `<div class="panel"><h2><span><img class="mini-face" src="${face(c.face)}" alt="">${esc(c.name)} <span class="dim" style="font-weight:400">· ${L('레벨', 'Level')} ${c.level}</span></span></h2>
        ${API.PLANS.flatMap(pl => pl.parts.map(id => [prod(id), fam.subs[pl.id]])).map(([p, s]) => { return `<div style="display:grid;gap:4px;margin-bottom:12px"><span class="chip ${p.id}" style="justify-self:start">${p.name}</span>
          ${s ? `<div class="prog"><span class="bar ${art(p.id)}"><i style="width:${Math.round(c.progress[p.id] / p.total * 100)}%"></i></span>${c.progress[p.id]}/${p.total}${unit(p)}</div>` : `<span class="dim" style="font-size:13px">${L('구독하지 않은 상품', 'Not subscribed')}</span>`}</div>`; }).join('')}
      </div>`).join('')}</div>`;
    } else if (tab === 'coupons') {
      body = `<h1>${L('쿠폰', 'Coupons')}</h1><p class="sub">${L('아이가 목표를 이루면 부모님께 쿠폰이 와요. 아이 화면에는 쿠폰도 가게도 보이지 않아요.', 'When a child reaches a goal, the parent gets a coupon. Children never see coupons or the shop.')}</p>
      ${fam.coupons.map(c => `<div class="coupon"><span class="dim">${esc(dv(c.why))}</span><b>${esc(dv(c.title))}</b><code>${c.code}</code><span class="dim" style="font-size:13px">${L(c.until + '까지 · 한 번 사용', 'Until ' + c.until + ' · one use')}</span>
        <div class="form-row" style="margin-top:6px"><button class="btn" data-copy="${c.code}">${L('코드 복사', 'Copy code')}</button><button class="btn" data-shop>${L('굿즈 스토어로 가기', 'Go to the goods store')}</button></div></div>`).join('') || `<p class="dim">${L('아직 쿠폰이 없어요', 'No coupons yet')}</p>`}
      <div class="panel"><h2>${L('쿠폰 받는 방법 (예시)', 'How to earn coupons (example)')}</h2><table>
        <tr><td>${L('상품의 한 달 수료증 받기', 'A product\'s monthly certificate')}</td><td>${L('굿즈 10% 할인', '10% off goods')}</td></tr><tr><td>${L('3개월 연속 수료', 'Three months in a row')}</td><td>${L('무료 배송 또는 스티커', 'Free shipping or stickers')}</td></tr></table>
        <p class="note" style="margin-top:10px">${L('스토어는 GP 판매 회사의 기존 쇼핑몰이에요. 쇼핑몰에서 이 코드를 입력해요.', 'The store is GP\'s sales company\'s existing shop. The parent types the code there.')}</p></div>`;
    } else if (tab === 'profiles') {
      body = `<h1>${L('가족 프로필', 'Family profiles')}</h1><p class="sub">${L('아이는 4명까지. 이름 대신 별명도 좋아요. 사진은 받지 않아요.', 'Up to 4 children. A nickname is fine. No photos.')}</p>
      <div class="panel"><div class="kids">${fam.children.map(c => `<div class="kid"><img src="${face(c.face)}" alt=""><b>${esc(c.name)}</b><span class="dim" style="font-size:12px">${L('레벨', 'Level')} ${c.level}</span></div>`).join('')}
        ${fam.children.length < 4 ? `<button class="kid add" id="addKid"><span class="plus">+</span><b>${L('아이 추가', 'Add a child')}</b></button>` : ''}</div></div>`;
    } else if (tab === 'consults') {
      const mine = await API.myInquiries();
      body = `<h1>${L('상담 문의', 'My questions')}</h1><p class="sub">${L('GP INSIGHT에 남긴 문의와 답변이에요.', 'Questions you left for GP INSIGHT, and the answers.')}</p>
      ${mine.map(q => inquiryCard(q, true)).join('') || `<p class="dim">${L('아직 남긴 문의가 없어요.', 'No questions yet.')}</p>`}
      <a class="btn primary" href="#/consult" style="justify-self:start">${L('새 상담 문의', 'Ask a new question')}</a>`;
    } else if (tab === 'friends') {
      body = `<h1>${L('GP FRIENDS 수업', 'GP FRIENDS classes')}</h1><p class="sub">${L('신청 상태, 다음 수업, GP 채팅이에요. 같은 GPEIS 계정이라 따로 로그인하지 않아요.', 'Sign-up status, next lesson and class chat. Same GPEIS account, no second log-in.')}</p>
      ${gpfFrame('parent', '/p/mine', gpfParentExtra(fam))}`;
    } else if (tab === 'privacy') {
      body = `<h1>${L('개인정보·동의', 'Privacy and consent')}</h1><p class="sub">${L('만 14세 미만 아이의 정보는 부모님 동의가 있어야 저장해요.', 'Information about children under 14 is stored only with a parent\'s consent.')}</p>
      <div class="panel"><table>
        <tr><td>${L('만 14세 미만 법정대리인 동의', 'Parent consent (child under 14)')}</td><td><span class="badge ok">${L('동의함', 'Given')} · ${fam.consent.date}</span></td></tr>
        <tr><td>${L('저장하는 아이 정보', 'What we store about the child')}</td><td>${L('별명, 얼굴 그림, 레벨, 진도', 'Nickname, face picture, level, progress')}</td></tr>
        <tr><td>${L('저장하지 않는 정보', 'What we do not store')}</td><td>${L('사진, 생일, 음성 녹음·그림(기기에만 남아요)', 'Photos, birthday, voice recordings and drawings (these stay on the device)')}</td></tr>
        <tr><td>${L('마케팅 알림 (선택)', 'Marketing messages (optional)')}</td><td><label class="switch"><input type="checkbox" ${fam.consent.marketing ? 'checked' : ''} disabled> ${L('받지 않음 (샘플)', 'Off (sample)')}</label></td></tr>
        <tr><td>${L('탈퇴하면', 'If you close the account')}</td><td>${L('아이 정보와 진도를 모두 지워요', 'All child information and progress is deleted')}</td></tr></table></div>`;
    }
    $app.innerHTML = topbar(authNav()) + `<div class="wrap shell">${side}<main class="main">${body}</main></div>`;
    bindCommon();
    $app.querySelectorAll('[data-cancel]').forEach(b => b.onclick = () => {
      const p = prod(b.dataset.cancel);
      modal(`<h2>${L(`${p.name} 해지할까요?`, `Cancel ${p.name}?`)}</h2><p style="margin:0">${L('다음 결제일부터 결제되지 않고, 그날까지는 계속 이용할 수 있어요.', 'No more payments from the next payment day; it stays open until then.')}</p>
        <button class="btn primary big" id="yes">${L('해지하기', 'Cancel subscription')}</button><button class="btn ghost" id="no">${L('그대로 두기', 'Keep it')}</button>`);
      document.getElementById('no').onclick = closeModal;
      document.getElementById('yes').onclick = async () => { await API.cancel(p.id); closeModal(); toast(L('해지 예약됐어요', 'Cancelled; open until the end of the period')); parentArea(tab); };
    });
    $app.querySelectorAll('[data-resume]').forEach(b => b.onclick = async () => { await API.resume(b.dataset.resume); toast(L('다시 구독 중이에요', 'Subscription resumed')); parentArea(tab); });
    $app.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => checkout(b.dataset.buy));
    $app.querySelectorAll('[data-receipt]').forEach(b => b.onclick = () => toast(L('실제 사이트에서는 결제 회사 영수증이 열려요', 'The real site opens the payment company\'s receipt')));
    $app.querySelectorAll('[data-shop]').forEach(b => b.onclick = () => toast(L('실제 사이트에서는 판매 회사 쇼핑몰로 이동해요', 'The real site goes to the sales company\'s shop')));
    $app.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => { navigator.clipboard?.writeText(b.dataset.copy).then(() => toast(L('복사했어요', 'Copied')), () => toast(b.dataset.copy)); });
    const add = document.getElementById('addKid');
    if (add) add.onclick = () => {
      const faces = ['ria', 'syd', 'wanda', 'don', 'coover'];
      modal(`<h2>${L('아이 추가', 'Add a child')}</h2><div class="form-row"><input id="kn" placeholder="${L('이름 또는 별명', 'Name or nickname')}" maxlength="10"></div>
        <div class="kids">${faces.map((f, i) => `<button class="kid ${i ? '' : 'on'}" data-f="${f}"><img src="${face(f)}" alt=""></button>`).join('')}</div>
        <button class="btn primary big" id="kok">${L('추가하기', 'Add')}</button>`);
      let pick = faces[0];
      $modal.querySelectorAll('[data-f]').forEach(x => x.onclick = () => { $modal.querySelectorAll('[data-f]').forEach(y => y.classList.remove('on')); x.classList.add('on'); pick = x.dataset.f; });
      document.getElementById('kok').onclick = async () => {
        const n = document.getElementById('kn').value.trim(); if (!n) { toast(L('이름을 적어 주세요', 'Please type a name')); return; }
        try { await API.addChild(n, pick); closeModal(); toast(L(n + ' 추가됨', n + ' added')); parentArea('profiles'); } catch (e) { toast(L(e.message, 'Up to 4 children per account')); }
      };
    };
  }

  /* ---------- Product placeholder (the gate) ---------- */
  async function play(id, q) {
    const p = prod(id); if (!p) return home();
    const s = API.session();
    const school = q.get('school');
    const can = school || q.get('sample') || (s && s.role === 'parent' && await API.hasProduct(id));
    if (!can) {
      $app.innerHTML = topbar(authNav()) + `<main class="wrap"><div class="auth" style="text-align:center">
        <div style="font-size:42px">🔒</div><h1>${L(`${p.name}은(는) 구독 후 열려요`, `${p.name} opens after you subscribe`)}</h1>
        <p>${L('이 화면이 "구매한 상품만 열기"예요. 서버가 우리 가족의 구독을 확인한 뒤에만 내용을 보내 줘요.', 'This is "only what you bought opens": the server sends the content only after it has checked the family\'s subscription.')}</p>
        <button class="btn primary big" id="sub">${won(p.price)}/${L('월 구독하기', 'month · Subscribe')}</button><a class="btn" ${GPFIS_SAMPLE[id] ? 'target="_blank" rel="noopener"' : ''} href="${id === 'library' ? '#/play/library?sample=1' : GPFIS_SAMPLE[id] || '#/open?p=' + id}">${L('맛보기 보기', 'Try a sample')}</a></div></main>`;
      bindCommon();
      document.getElementById('sub').onclick = () => { if (!s || s.role !== 'parent') { sessionStorage.setItem('gpdemo.after', id); location.hash = '#/login'; } else checkout(id); };
      return;
    }
    const bg = id === 'library' ? 'assets/gb.webp' : id === 'math' ? 'assets/forest.webp' : '';
    const who = school ? decodeURIComponent(school) : (q.get('sample') ? L('맛보기', 'Sample') : '');
    $app.innerHTML = `<div class="prod">${topbar(school ? `<a class="btn" href="#/kid">← ${L('친구 바꾸기', 'Next child')}</a>` : `<a class="btn" href="${s && s.role === 'parent' ? '#/family' : '#/'}">← ${L('나가기', 'Leave')}</a>`)}
      <div class="stage" style="${bg ? `background-image:url(${bg})` : 'background:linear-gradient(135deg,#ff8a65,#d65a3c)'}">
        <div class="card"><span class="chip ${id}" style="justify-self:center">${who ? esc(who) : L('구독 중', 'Subscribed')}</span>
          <h1 style="font:600 30px var(--round)">${p.name}</h1>
          ${id === 'library' ? '' : `<p style="margin:0">${L(`여기서 ${p.name}이(가) 열려요. 이 샘플은 정문과 계정만 보여 주고, 상품 내용은 각 프로젝트에서 만들어요.`, `${p.name} opens here. This sample only shows the front door and accounts; each product is built in its own project.`)}</p>`}
          ${id === 'library' ? `<a class="btn primary big" style="justify-self:center" href="https://gp-eis.github.io/gb-magic-library/" target="_blank" rel="noopener">${L('데모 열기', 'Open the demo')} ↗</a>` : GPFIS_SAMPLE[id] ? `<a class="btn primary big" style="justify-self:center" href="${GPFIS_SAMPLE[id]}" target="_blank" rel="noopener">${L('열기', 'Open')} ↗</a>` : `<span class="dim" hidden>${L('아직 만드는 중 (Fresh Math 계획 단계, Let’s Go Readers)', 'Not built yet (Fresh Math is at the plan stage; Let’s Go Readers is being prepared)')}</span>`}
        </div></div></div>`;
    bindCommon();
  }

  /* ---------- Teacher ---------- */
  function qrCanvas(text, px = 4) {
    // A QR-looking pattern from the text (sample only; a real QR library would draw a scannable one).
    const n = 21, c = document.createElement('canvas'); c.width = c.height = n * px; const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#1c2433';
    let h = 0; for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { h = (h * 1103515245 + 12345) >>> 0; if ((h >> 16) & 1) g.fillRect(x * px, y * px, px, px); }
    const eye = (x, y) => { g.fillStyle = '#1c2433'; g.fillRect(x * px, y * px, 7 * px, 7 * px); g.fillStyle = '#fff'; g.fillRect((x + 1) * px, (y + 1) * px, 5 * px, 5 * px); g.fillStyle = '#1c2433'; g.fillRect((x + 2) * px, (y + 2) * px, 3 * px, 3 * px); };
    eye(0, 0); eye(n - 7, 0); eye(0, n - 7);
    return c;
  }
  const progCell = (st, p) => `<td><div class="prog"><span class="bar ${art(p.id)}"><i style="width:${Math.round(st.progress[p.id] / p.total * 100)}%"></i></span>${st.progress[p.id]}/${p.total}</div></td>`;

  /* ---------- School activity (8 Dec 2026): teachers and classroom tablets write to API.track; the 관리자 site reads it.
     The licence switch and notices go the other way: GP staff change them, the principal, teachers and tablets see them. ---------- */
  const actLast = (act, who) => { const a = act.find(x => x.who === who); return a ? API.daysAgo(a.d) : null; };   // newest first
  const agoTxt = d => d === null ? L('기록 없음', 'No record') : d === 0 ? L('오늘', 'Today') : d === 1 ? L('어제', 'Yesterday') : d >= 14 ? L('2주 넘게 안 들어옴', 'Not in for 2+ weeks') : L(d + '일 전', d + ' days ago');
  /* 9 Dec 2026 (boss's meeting): what the 원장 — and GP staff — must see at a glance, per class and per teacher.
     This week = the last 7 days of records. Stamps = one per programme open in the class this month. */
  const STAMP = { library: L('책', 'Book'), math: L('수학', 'Math'), phonics: L('리더스', 'Readers') };
  function schoolChecks(sch, act) {
    const week = act.filter(a => API.daysAgo(a.d) < 7);
    const isVideo = a => a.kind === 'material' && (a.how === '교실 화면에 틀기' || /영상/.test(a.mat || ''));
    const classes = sch.classes.map(c => {
      const t = sch.teachers.find(x => x.classes.includes(c.id) && x.status === '사용 중');
      const kids = sch.students.filter(k => k.classId === c.id);
      const tw = t ? week.filter(a => a.who === t.id) : [];
      const days = new Set(tw.filter(a => a.kind === 'login').map(a => a.d)).size;
      const videos = tw.filter(isVideo).length, lessons = tw.filter(a => a.kind === 'lesson' || a.kind === 'material').length;
      const played = new Set(week.filter(a => a.kind === 'play' && a.cls === c.id).map(a => a.who)).size;
      const last = t ? actLast(act, t.id) : null;
      const problem = !t ? L('선생님 없음', 'No teacher') : !days ? L('이번 주 접속 없음 · 면담 필요', 'Not in this week · talk to them') : !videos ? L('이번 주 영상을 안 틀었어요', 'No videos played this week') : '';
      return { c, t, kids, days, videos, lessons, played, last, problem };
    });
    const opens = c => Object.keys(c.months).filter(p => c.months[p] && sch.licence.products.includes(p));
    const kids = sch.students.map(k => {
      const c = sch.classes.find(x => x.id === k.classId), need = opens(c), got = need.filter(p => !(k.miss || []).includes(p));
      const reg = k.reg || { now: true, next: 'done' };
      const issues = [];
      if (!reg.now) issues.push(L('이번 달 등록 안 됐는데 수업 중', 'In class without this month\'s registration'));
      if (reg.next !== 'done') issues.push(L('다음 달 등록 아직', 'Next month not registered yet'));
      if (got.length < need.length) issues.push(L(`도장 ${got.length}/${need.length} · ${need.filter(p => !got.includes(p)).map(p => STAMP[p]).join(', ')} 없음`, `Stamps ${got.length}/${need.length} · missing ${need.filter(p => !got.includes(p)).map(p => STAMP[p]).join(', ')}`));
      return { k, c, need, got, reg, issues };
    });
    return { classes, kids };
  }
  const stampCells = x => x.need.map(p => `<span class="stamp ${x.got.includes(p) ? 'on' : ''}" title="${STAMP[p]}">${x.got.includes(p) ? '✓' : '·'} ${STAMP[p]}</span>`).join('');
  function checksHtml(sch, act, all) {
    const { classes, kids } = schoolChecks(sch, act);
    const badKids = kids.filter(x => x.issues.length), badCls = classes.filter(x => x.problem);
    const todo = [
      ...badCls.map(x => `<li class="warn"><b>${esc(x.c.name)} · ${esc(x.t ? x.t.name : '-')}</b> ${x.problem}</li>`),
      ...badKids.filter(x => !x.reg.now).map(x => `<li class="warn"><b>${esc(x.k.name)} (${esc(x.c.name)})</b> ${L('이번 달 등록이 안 됐는데 수업을 하고 있어요', 'is in class without this month\'s registration')}</li>`),
      ...badKids.filter(x => x.reg.now && x.reg.next !== 'done').map(x => `<li><b>${esc(x.k.name)} (${esc(x.c.name)})</b> ${L('다음 달 등록이 아직이에요', 'has not registered for next month')}</li>`),
      ...badKids.filter(x => x.got.length < x.need.length).map(x => `<li><b>${esc(x.k.name)} (${esc(x.c.name)})</b> ${L('이달 도장', 'stamps this month')} ${x.got.length}/${x.need.length} · ${x.need.filter(p => !x.got.includes(p)).map(p => STAMP[p]).join(', ')} ${L('없음', 'missing')}</li>`)
    ];
    const rows = all ? kids : badKids;
    return `<div class="panel chk-todo"><h2>${L('확인할 일', 'To check')} <span class="badge ${todo.length ? 'warn' : 'ok'}">${todo.length}</span></h2>
      ${todo.length ? `<ul>${todo.join('')}</ul>` : `<p class="dim" style="margin:0">${L('이번 주는 모두 잘 되고 있어요', 'Everything is fine this week')}</p>`}</div>
    <div class="panel scroll"><h2>${L('반·선생님별 이번 주', 'This week by class and teacher')}</h2><table><tr><th>${L('반 · 반 코드', 'Class · code')}</th><th>${L('선생님', 'Teacher')}</th><th>${L('마지막 접속', 'Last in')}</th><th class="num">${L('접속한 날', 'Days in')}</th><th class="num">${L('영상 틀기', 'Videos played')}</th><th class="num">${L('수업 자료', 'Lessons')}</th><th>${L('태블릿 쓴 아이', 'Children on tablet')}</th><th>${L('상태', 'Status')}</th></tr>
      ${classes.map(x => `<tr class="${x.problem ? 'row-alert' : ''}"><td>${esc(x.c.name)} <code>${x.c.code}</code></td><td>${esc(x.t ? x.t.name : '-')}</td><td>${agoTxt(x.last)}</td><td class="num">${x.days}/5</td><td class="num">${x.videos}</td><td class="num">${x.lessons}</td><td><div class="prog"><span class="bar"><i style="width:${x.kids.length ? Math.round(x.played / x.kids.length * 100) : 0}%"></i></span>${x.played}/${x.kids.length}</div></td><td>${x.problem ? `<span class="badge warn">${x.problem}</span>` : `<span class="badge ok">${L('잘 하고 있어요', 'Going well')}</span>`}</td></tr>`).join('')}</table>
      <p class="note" style="margin-top:8px">${L('반 코드로 들어온 교실 화면·태블릿 기록이에요. "영상 틀기"는 선생님이 교실 화면에 수업 영상을 튼 횟수예요.', 'Records from classroom screens and tablets that log in with the class code. "Videos played" counts lesson videos the teacher played on the classroom screen.')}</p></div>
    <div class="panel scroll"><h2>${all ? L('원생 전체 · 등록과 이달 도장', 'All children · registration and stamps') : L('확인이 필요한 원생', 'Children to check')} <a class="dim" style="font-size:13px;font-weight:400;margin-left:8px" href="${all ? '#/admin' : '#/admin/check'}">${all ? L('← 확인할 것만', '← Only those to check') : L('원생 전체 보기 →', 'See every child →')}</a></h2>
      <table><tr><th>${L('이름', 'Name')}</th><th>${L('반', 'Class')}</th><th>${L('이번 달 등록', 'This month')}</th><th>${L('다음 달 등록', 'Next month')}</th><th>${L('이달 도장', 'Stamps this month')}</th><th>${L('마지막 접속', 'Last played')}</th></tr>
      ${rows.map(x => `<tr class="${x.reg.now ? '' : 'row-alert'}"><td><img class="mini-face" src="${face(x.k.face)}" alt="">${esc(x.k.name)}</td><td>${esc(x.c.name)}</td><td>${x.reg.now ? `<span class="badge ok">${L('등록', 'Registered')}</span>` : `<span class="badge warn">${L('안 됨', 'Not registered')}</span>`}</td><td>${x.reg.next === 'done' ? `<span class="badge ok">${L('등록', 'Registered')}</span>` : `<span class="badge warn">${L('아직', 'Not yet')}</span>`}</td><td>${stampCells(x)}</td><td>${agoTxt(actLast(act, x.k.id))}</td></tr>`).join('') || `<tr><td class="dim">${L('없어요', 'None')}</td></tr>`}</table></div>`;
  }
  const noticeSeen = () => { try { return JSON.parse(sessionStorage.getItem('gpdemo.noticeSeen')) || []; } catch (e) { return []; } };
  function schoolBanner(sch) {
    const off = sch.licence.state === 'paused';
    const notes = API.schoolNotices().filter(n => !noticeSeen().includes(n.id)).slice(0, 2);
    return `${off ? `<div class="sch-banner off"><b>⏸ ${L('이용권이 잠시 멈췄어요', 'The licence is paused')}</b><span>${L('수업 자료와 교실 태블릿이 열리지 않아요. GP 담당자에게 문의해 주세요.', 'Lesson materials and classroom tablets will not open. Please contact GP.')}</span></div>` : ''}
      ${notes.map(n => `<div class="sch-banner"><b>📢 [GPEIS] ${esc(n.title)}</b><span>${esc(n.body)}</span><small>${esc(n.at.slice(5))} · ${L('GP 본사', 'GP head office')}</small><button class="sch-x" data-seen="${n.id}" aria-label="${L('닫기', 'Close')}">×</button></div>`).join('')}`;
  }
  function bindBanner(again) {
    $app.querySelectorAll('[data-seen]').forEach(b => b.onclick = () => { try { sessionStorage.setItem('gpdemo.noticeSeen', JSON.stringify([...noticeSeen(), b.dataset.seen])); } catch (e) {} again(); });
  }

  function visitTeacher() {
    $app.innerHTML = topbar(authNav()) + `<main class="wrap gpf-in"><h1>GP FRIENDS <span class="dim" style="font-size:16px;font-weight:400">· ${L('방문 수업 선생님', 'home-visit teacher')}</span></h1>
      <p class="sub">${L('GP가 승인한 프리랜서 선생님만 들어와요. 유치원 반·아이 정보는 보이지 않아요.', 'Only freelance teachers approved by GP. No school classes or children are shown here.')}</p>
      ${gpfFrame('teacher', '/t', '&pc=1', 780)}</main>`;
    bindCommon();
  }

  async function teacher(view, arg) {
    if (view === 'friends') view = '';   // older link: GP FRIENDS teachers now have their own log-in (#/visit-teacher)
    const sch = await API.school();
    const cls = sch.classes[0];
    const act = API.activity();
    const kids = sch.students.filter(s => s.classId === cls.id).map(k => ({ ...k, ago: actLast(act, k.id) }));
    const side = `<aside class="side"><div class="who"><b>${cls.teacher}</b>${sch.name}</div>
      <a href="#/teacher" class="${!view ? 'on' : ''}">${L('우리 반 진도', 'My class')}</a><a href="#/teacher/lessons" class="${view === 'lessons' ? 'on' : ''}">${L('수업 자료', 'Lesson materials')}</a><a href="#/teacher/cards" class="${view === 'cards' ? 'on' : ''}">${L('로그인 카드', 'Login cards')}</a><a href="#/kid">${L('아이 입장 화면', 'Child log-in screen')}</a></aside>`;
    const avg = key => Math.round(kids.reduce((a, k) => a + k.progress[key], 0) / kids.length * 10) / 10;
    const SP = P.filter(p => sch.licence.products.includes(p.id));   // 14 Dec: only the programmes this school subscribes to
    let body = '';
    if (!view) {
      const idle = kids.filter(k => k.ago === null || k.ago >= 14);
      body = `<h1>${cls.name} <span class="dim" style="font-size:16px;font-weight:400">· ${L('레벨', 'Level')} ${cls.level} · ${kids.length}${L('명', ' children')}</span></h1>
      <div class="grid3">${SP.map(p => `<div class="panel stat"><b>${avg(p.id)}<small class="dim">/${p.total}${unit(p)}</small></b><span>${p.name} ${L('평균', 'average')}</span></div>`).join('')}</div>
      ${idle.length ? `<div class="note" style="background:var(--warn-soft);color:var(--warn)">${L('이번 주에 아직 안 들어온 친구', 'Not played yet this week')}: ${idle.map(k => k.name).join(', ')}</div>` : ''}
      <div class="panel scroll"><h2>${L('아이별 · 상품별 진도 (3월)', 'Progress per child and product (March)')} <button class="btn" data-excel>${L('엑셀로 내보내기', 'Export to Excel')}</button></h2>
      <table><tr><th>${L('이름', 'Name')}</th>${SP.map(p => `<th>${p.name}</th>`).join('')}<th>${L('마지막 접속', 'Last played')}</th></tr>
      ${kids.map(k => `<tr class="${k.ago === null || k.ago >= 14 ? 'row-alert' : ''}"><td><a href="#/teacher/student/${k.id}" style="color:inherit;text-decoration:none"><img class="mini-face" src="${face(k.face)}" alt="">${k.name}</a></td>${SP.map(p => progCell(k, p)).join('')}<td>${agoTxt(k.ago)}</td></tr>`).join('')}</table></div>`;
    } else if (view === 'lessons') {
      const progs = P.filter(p => sch.licence.products.includes(p.id) && cls.months[p.id]);
      const off = sch.licence.state === 'paused';
      const HOWB = { V: L('교실 화면에 틀기', 'Show on class screen'), W: L('인쇄하기', 'Print'), S: L('반 전체 말하기', 'Whole-class speaking'), G: L('태블릿으로 같이 하기', 'Do together on tablets'), B: L('태블릿으로 같이 하기', 'Do together on tablets') };
      const mine = act.filter(a => a.who === 't1' && a.kind !== 'login' && API.daysAgo(a.d) === 0);
      body = `<h1>${L('수업 자료', 'Lesson materials')} <span class="dim" style="font-size:16px;font-weight:400">· ${cls.name} · ${L('3월', 'March')}</span></h1>
      <p class="sub">${L('원장님이 이번 달 연 프로그램만 보여요. 누르면 수업 화면이 열리고, 연 기록이 남아요 (GP 이용 기록에 보여요).', 'Only the programmes the principal opened this month. Opening one starts the lesson screen and is recorded (GP sees it in Usage).')}</p>
      ${off ? `<div class="panel"><p style="margin:0">🔒 ${L('이용권이 멈춰 있어서 지금은 열 수 없어요.', 'The licence is paused, so nothing can be opened now.')}</p></div>` : progs.map(p => `<div class="panel"><h2><span class="chip ${p.id}">${p.name}</span></h2><div class="lesson-grid">
        ${UMAT[p.id].map(([n, t]) => `<a class="lesson-btn" href="${PROG_URL[p.id] || '#/teacher/lessons'}" ${PROG_URL[p.id] ? 'target="_blank" rel="noopener"' : ''} data-open="${p.id}|${esc(n)}|${t}"><span class="badge muted">${UTYPE[t]()}</span><b>${dv(n)}</b><small>${HOWB[t]} ↗</small></a>`).join('')}</div></div>`).join('')}
      <div class="panel"><h2>${L('오늘 내 수업 기록', 'My lessons today')}</h2>${mine.length ? `<table class="utab">${mine.map(a => `<tr><td class="dim">${a.t}</td><td><span class="chip ${a.prog}">${UPROG[a.prog].replace('GB Magic ', '')}</span></td><td>${dv(a.mat)}</td><td class="dim">${dv(a.how)}</td></tr>`).join('')}</table>` : `<p class="dim" style="margin:0">${L('아직 없어요. 위에서 자료를 열어 보세요.', 'Nothing yet. Open a material above.')}</p>`}</div>`;
    } else if (view === 'student') {
      const k = sch.students.find(s => s.id === arg);
      body = `<a href="#/teacher" class="dim">← ${cls.name}</a><h1><img class="mini-face" style="width:44px;height:44px" src="${face(k.face)}" alt="">${k.name}</h1>
      <div class="grid3">${SP.map(p => `<div class="panel"><span class="chip ${p.id}">${p.name}</span><div class="stat" style="margin-top:8px"><b>${k.progress[p.id]}<small class="dim">/${p.total}${unit(p)}</small></b><span>${L('3월 진도', 'March progress')}</span></div><div class="bar ${art(p.id)}" style="margin-top:8px"><i style="width:${Math.round(k.progress[p.id] / p.total * 100)}%"></i></div></div>`).join('')}</div>
      <div class="panel"><h2>${L('선생님 메모 (예시)', 'Teacher note (example)')}</h2><p class="dim" style="margin:0">${L('자세한 활동 기록(어떤 책·트레일·소리를 했는지)은 실제 버전에서 상품별로 보여 줘요. 음성 녹음과 그림은 기기에만 남아서 여기에는 없어요.', 'The real version shows the detailed record per product (which books, trails and sounds). Voice recordings and drawings stay on the device, so they are not here.')}</p></div>`;
    } else if (view === 'cards') {
      body = `<h1>${L('로그인 카드', 'Login cards')}</h1><p class="sub">${L('교실 태블릿은 반 코드나 반 QR을 한 번만 입력해요. 개인 기기에는 아이별 QR 카드를 써요.', 'A classroom tablet needs the class code or class QR only once. Own devices use a QR card per child.')}</p>
      <div class="panel" style="display:flex;gap:24px;align-items:center;flex-wrap:wrap"><div id="classQr"></div><div><span class="eyebrow">${L('반 코드', 'Class code')}</span><div class="code-box">${cls.code}</div><span class="dim">${cls.name} · ${L('태블릿에서 입력', 'type it on the tablet')}</span></div></div>
      <div class="panel"><h2>${L('아이별 카드', 'Cards per child')} <span class="dim" style="font-size:13px;font-weight:400">${L('실제로는 인쇄용 PDF', 'a printable PDF in the real version')}</span></h2><div class="cards" id="cards">
      ${kids.map(k => `<div class="lcard" data-id="${k.id}"><img class="f" src="${face(k.face)}" alt=""><b>${k.name}</b><span class="pp" title="${L('그림 비밀번호', 'Picture password')}">${k.picPass.join('')}</span></div>`).join('')}</div></div>`;
    }
    $app.innerHTML = topbar(authNav()) + `<div class="wrap shell">${side}<main class="main">${schoolBanner(sch)}${body}</main></div>`;
    bindCommon(); bindBanner(() => teacher(view, arg));
    // 14 Dec: a material opens the real programme in a new tab; the open is still recorded for GP 이용 기록
    $app.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => {
      const [prog, mat, t] = b.dataset.open.split('|'), how = { V: '교실 화면에 틀기', W: '인쇄', S: '반 전체 말하기', G: '태블릿으로 같이 하기', B: '태블릿으로 같이 하기' }[t];
      API.track({ who: 't1', kind: t === 'W' || t === 'V' ? 'material' : 'lesson', cls: cls.id, prog, mat, how, mins: 10 + (mat.length % 15) });
      toast(L('수업 화면을 새 탭에 열었어요 · 이용 기록에 남았어요', 'Opened in a new tab · recorded in Usage'));
      setTimeout(() => teacher(view, arg), 300);
    }));
    $app.querySelectorAll('[data-excel]').forEach(b => b.onclick = () => toast(L('실제 버전에서는 엑셀 파일로 내려받아요', 'The real version downloads an Excel file')));
    if (view === 'cards') {
      document.getElementById('classQr').appendChild(Object.assign(qrCanvas(cls.code, 6), { className: 'qr' }));
      $app.querySelectorAll('.lcard').forEach(el => el.insertBefore(qrCanvas(el.dataset.id, 3), el.querySelector('b')));
    }
  }

  /* ---------- School admin ---------- */
  async function admin(tab = '') {
    const sch = await API.school();
    const Lc = sch.licence;
    const count = c => c.count != null ? c.count : sch.students.filter(s => s.classId === c.id).length;
    const TABS = [['', L('한눈에 보기', 'Overview')], ['check', L('원생 점검표', 'Children check')], ['classes', L('반', 'Classes')], ['teachers', L('선생님', 'Teachers')], ['students', L('원생', 'Children')], ['schedule', L('시간표', 'Timetable')], ['billing', L('이용권 · 청구서', 'Licence and invoices')]];
    const side = `<aside class="side"><div class="who"><b>${sch.admin}</b>${sch.name}</div>
      ${TABS.map(([k, n]) => `<a href="#/admin${k ? '/' + k : ''}" class="${k === tab ? 'on' : ''}">${n}</a>`).join('')}</aside>`;
    const pname = id => prod(id).name.replace('GB Magic ', '');
    let body = '';
    if (!tab) {
      body = `<h1>${sch.name}</h1><p class="sub">${L('2027년 3월 · 이용권', 'March 2027 · licence')} ${Lc.from} ~ ${Lc.to}</p>
      <div class="grid3">
        <div class="panel stat"><b>${sch.classes.length}</b><span>${L('반', 'Classes')}</span></div>
        <div class="panel stat"><b>${Lc.used}<small class="dim">/${Lc.seats}</small></b><span>${L('사용 중인 자리', 'Seats used')}</span></div>
        <div class="panel stat"><b>${Lc.products.length}</b><span>${L('이용 상품', 'Products')}</span></div>
      </div>
      ${checksHtml(sch, API.activity(), false)}
      <div class="panel scroll"><h2>${L('반별 진도', 'Progress by class')}</h2><table><tr><th>${L('반', 'Class')}</th><th>${L('선생님', 'Teacher')}</th><th class="num">${L('원생', 'Children')}</th>${P.map(p => `<th>${p.name}</th>`).join('')}</tr>
      ${sch.classes.map((c, i) => `<tr><td>${esc(c.name)}</td><td>${esc(dv(c.teacher))}</td><td class="num">${count(c)}</td>${P.map((p, j) => c.months[p.id] ? `<td><div class="prog"><span class="bar ${art(p.id)}"><i style="width:${[58, 41, 33][(i + j) % 3]}%"></i></span>${[58, 41, 33][(i + j) % 3]}%</div></td>` : `<td class="dim">${L('닫힘', 'Closed')}</td>`).join('')}</tr>`).join('')}</table></div>`;
    } else if (tab === 'check') {
      body = `<h1>${L('원생 점검표', 'Children check')}</h1><p class="sub">${L('반마다 선생님이 자료를 쓰고 있는지, 아이마다 등록과 이달 도장이 다 됐는지 한눈에 봐요.', 'Whether each class\'s teacher is using the materials, and whether each child is registered and has this month\'s stamps.')}</p>${checksHtml(sch, API.activity(), true)}`;
    } else if (tab === 'classes') {
      body = `<h1>${L('반', 'Classes')}</h1><p class="sub">${L('반마다 선생님, 레벨, 열어 줄 상품을 정해요.', 'Each class gets a teacher, a level and the products to open.')}</p>
      <div class="panel scroll"><table><tr><th>${L('반', 'Class')}</th><th>${L('선생님', 'Teacher')}</th><th>${L('레벨', 'Level')}</th><th>${L('반 코드', 'Class code')}</th>${P.map(p => `<th>${p.name}<br><span class="dim">${L('3월 열기', 'March open')}</span></th>`).join('')}</tr>
      ${sch.classes.map(c => `<tr><td>${esc(c.name)}</td><td>${esc(dv(c.teacher))}</td><td>${c.level}</td><td><code>${c.code}</code></td>${P.map(p => `<td><label class="switch"><input type="checkbox" data-month="${c.id}|${p.id}" ${c.months[p.id] ? 'checked' : ''}> ${c.months[p.id] ? L('열림', 'Open') : L('닫힘', 'Closed')}</label></td>`).join('')}</tr>`).join('')}</table></div>
      <div class="panel"><h2>${L('새 반 만들기', 'New class')}</h2><form class="form-row" id="newClass"><input id="cn" placeholder="${L('반 이름 (예: 꽃잎반)', 'Class name (e.g. 꽃잎반)')}" required><select id="ct">${sch.teachers.map(t => `<option>${esc(t.name)}</option>`).join('')}</select><select id="cl"><option>A</option><option selected>B</option><option>C</option></select><button class="btn primary">${L('만들기', 'Create')}</button></form></div>`;
    } else if (tab === 'teachers') {
      body = `<h1>${L('선생님', 'Teachers')}</h1><p class="sub">${L('원장님이 선생님을 초대해요. 선생님은 받은 링크를 열고 카카오·네이버·구글·이메일로 가입하면 바로 맡은 반이 보여요.', 'The principal invites teachers. A teacher opens the link, signs up with Kakao, Naver, Google or email, and sees their class straight away.')}</p>
      <div class="panel scroll"><table><tr><th>${L('이름', 'Name')}</th><th>${L('이메일 · 휴대폰', 'Email or phone')}</th><th>${L('로그인', 'Login')}</th><th>${L('상태', 'Status')}</th><th>${L('맡은 반', 'Class')}</th><th></th></tr>
      ${sch.teachers.map(t => `<tr><td>${esc(t.name)}</td><td>${esc(t.contact)}</td><td>${t.login}</td>
        <td>${t.status === '사용 중' ? `<span class="badge ok">${dv(t.status)}</span>` : `<span class="badge warn">${dv(t.status)}</span>`}</td>
        <td><select data-assign="${t.id}" aria-label="${esc(t.name)}"><option value="">${L('반 고르기', 'Pick a class')}</option>${sch.classes.map(c => `<option value="${c.id}" ${t.classes.includes(c.id) ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></td>
        <td style="white-space:nowrap">${t.status !== '사용 중' ? `<button class="btn" data-accept="${t.id}">${L('샘플: 수락하기', 'Sample: accept')}</button> ` : ''}<button class="btn ghost" data-remove="${t.id}">${L('내보내기', 'Remove')}</button></td></tr>`).join('')}</table></div>
      <div class="panel"><h2>${L('선생님 초대하기', 'Invite a teacher')}</h2><form class="form-row" id="invite">
        <input id="tn" placeholder="${L('이름 (예: 김선생님)', 'Name (e.g. 김선생님)')}" required><input id="tc" placeholder="${L('이메일 또는 휴대폰 번호', 'Email or phone number')}" required>
        <select id="tcl"><option value="">${L('맡을 반 (나중에)', 'Class (later)')}</option>${sch.classes.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
        <button class="btn primary">${L('초대 보내기', 'Send invite')}</button></form>
        <p class="note" style="margin-top:10px">${L('초대는 알림톡이나 이메일로 가요. 선생님은 자기 반만 보고, 다른 반·결제·가정 정보는 못 봐요. 그만둔 선생님은 "내보내기"하면 바로 못 들어와요.', 'The invite goes by KakaoTalk message or email. Teachers see only their own class, never other classes, payments or family details. "Remove" locks out a teacher who has left, straight away.')}</p></div>`;
    } else if (tab === 'students') {
      body = `<h1>${L('원생', 'Children')}</h1><p class="sub">${L('성과 이름(또는 이름만), 반, 얼굴 그림만 받아요. 사진·생일·주민번호는 받지 않아요.', 'Only a (first) name, class and face picture. No photos, birthdays or ID numbers.')}</p>
      <div class="panel" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn" data-x>${L('엑셀 명단 올리기', 'Upload an Excel list')}</button><button class="btn" data-x>${L('한 명 추가', 'Add one child')}</button><span class="dim" style="font-size:13px">${L('3월에는 GP가 명단을 받아 대신 넣어 드려요.', 'In March, GP loads the list for the school.')}</span></div>
      <div class="panel scroll"><table><tr><th>${L('이름', 'Name')}</th><th>${L('반', 'Class')}</th><th>${L('그림 비밀번호', 'Picture password')}</th><th>${L('가정 연결', 'Home link')}</th></tr>
      ${sch.students.map((k, i) => `<tr><td><img class="mini-face" src="${face(k.face)}" alt="">${k.name}</td><td>${sch.classes.find(c => c.id === k.classId).name}</td><td style="font-size:18px">${k.picPass.join('')}</td><td>${i % 4 === 0 ? `<span class="badge ok">${L('부모님 연결', 'Parent linked')}</span>` : `<span class="badge muted">${L('코드 보내기', 'Send code')}</span>`}</td></tr>`).join('')}</table></div>`;
    } else if (tab === 'schedule') {
      const days = L('월,화,수,목,금', 'Mon,Tue,Wed,Thu,Fri').split(',');
      body = `<h1>${L('시간표', 'Timetable')}</h1><p class="sub">${L('반마다 요일별로 어떤 상품을 할지 정해요. 수업 시간 밖에는 교실 태블릿을 잠글 수도 있어요 (선택).', 'Which product each class uses on which day. Classroom tablets can be locked outside class time (optional).')}</p>
      <div class="panel scroll"><table class="sched"><tr><th>${L('반', 'Class')}</th>${days.map(d => `<th>${d}</th>`).join('')}</tr>
      ${sch.classes.map(c => `<tr><td style="text-align:left">${esc(c.name)}</td>${(sch.schedule[c.id] || []).map(x => `<td>${x ? `<span class="chip ${x}">${pname(x)}</span>` : '<span class="dim">-</span>'}</td>`).join('')}</tr>`).join('')}</table></div>
      <p class="note">${L('시간표 편집은 2단계(4~6월) 기능이에요. 3월에는 보기만 있어요.', 'Editing the timetable comes in phase 2 (April-June). In March it is view-only.')}</p>`;
    } else if (tab === 'billing') {
      body = `<h1>${L('이용권 · 청구서', 'Licence and invoices')}</h1>
      <div class="panel"><table><tr><td>${L('상품', 'Products')}</td><td>${Lc.products.map(id => `<span class="chip ${id}">${prod(id).name}</span>`).join(' ')}</td></tr>
        <tr><td>${L('자리', 'Seats')}</td><td>${L(`${Lc.seats}명 (사용 ${Lc.used}명)`, `${Lc.seats} (${Lc.used} used)`)}</td></tr><tr><td>${L('기간', 'Period')}</td><td>${Lc.from} ~ ${Lc.to}</td></tr></table>
        <div class="form-row" style="margin-top:12px"><button class="btn" data-x>${L('자리 추가 견적 요청', 'Ask for a quote for more seats')}</button></div></div>
      <div class="panel scroll"><h2>${L('청구서', 'Invoices')}</h2><table><tr><th>${L('번호', 'No.')}</th><th>${L('날짜', 'Date')}</th><th>${L('내용', 'Item')}</th><th class="num">${L('금액', 'Amount')}</th><th>${L('입금', 'Payment')}</th><th>${L('세금계산서', 'Tax invoice')}</th></tr>
      ${sch.invoices.map(v => `<tr><td>${v.no}</td><td>${v.date}</td><td>${esc(dv(v.item))}</td><td class="num">${won(v.amount)}</td><td><span class="badge ok">${dv(v.status)}</span></td><td>${dv(v.tax)}</td></tr>`).join('')}</table></div>
      <p class="note">${L('기관은 견적서 → 청구서·세금계산서 → 계좌이체. 가격은 예시예요.', 'Schools: quote → invoice and tax invoice → bank transfer. Prices are examples.')}</p>`;
    }
    $app.innerHTML = topbar(authNav()) + `<div class="wrap shell">${side}<main class="main">${schoolBanner(sch)}${body}</main></div>`;
    bindCommon(); bindBanner(() => admin(tab));
    $app.querySelectorAll('[data-x]').forEach(b => b.onclick = notYet);
    $app.querySelectorAll('[data-month]').forEach(i => i.onchange = async () => { const [c, p] = i.dataset.month.split('|'); await API.setMonth(c, p, i.checked); toast(i.checked ? L('열었어요', 'Opened') : L('닫았어요', 'Closed')); admin(tab); });
    const inv = document.getElementById('invite');
    if (inv) inv.onsubmit = async e => {
      e.preventDefault();
      const n = document.getElementById('tn').value.trim(), c = document.getElementById('tc').value.trim();
      await API.inviteTeacher(n, c, document.getElementById('tcl').value);
      modal(`<h2>${L('초대를 보냈어요', 'Invite sent')}</h2><p style="margin:0">${L(`<b>${esc(n)}</b>님(${esc(c)})에게 초대 링크가 가요.`, `An invite link goes to <b>${esc(n)}</b> (${esc(c)}).`)}</p>
        <div class="note">${L('[GPEIS] 해바라기 영어유치원에서 선생님으로 초대했어요. 아래 링크를 눌러 가입해 주세요. https://…/invite/XXXX (샘플)', '[GPEIS] 해바라기 영어유치원 has invited you as a teacher. Tap the link below to sign up. https://…/invite/XXXX (sample)')}</div>
        <button class="btn primary big" id="ok">${L('확인', 'OK')}</button>`);
      document.getElementById('ok').onclick = () => { closeModal(); admin('teachers'); };
    };
    $app.querySelectorAll('[data-accept]').forEach(b => b.onclick = async () => { await API.acceptInvite(b.dataset.accept); toast(L('선생님이 가입했어요 (샘플)', 'The teacher has signed up (sample)')); admin('teachers'); });
    $app.querySelectorAll('[data-assign]').forEach(s => s.onchange = async () => { if (!s.value) return; await API.assignTeacher(s.dataset.assign, s.value); toast(L('맡은 반을 바꿨어요', 'Class changed')); admin('teachers'); });
    $app.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => {
      modal(`<h2>${L('이 선생님을 내보낼까요?', 'Remove this teacher?')}</h2><p style="margin:0">${L('바로 로그인할 수 없게 돼요. 반과 아이들의 진도는 그대로 남아요.', 'They can no longer log in. The class and the children\'s progress stay.')}</p>
        <button class="btn primary big" id="yes">${L('내보내기', 'Remove')}</button><button class="btn ghost" id="no">${L('취소', 'Cancel')}</button>`);
      document.getElementById('no').onclick = closeModal;
      document.getElementById('yes').onclick = async () => { await API.removeTeacher(b.dataset.remove); closeModal(); toast(L('내보냈어요', 'Removed')); admin('teachers'); };
    });
    const f = document.getElementById('newClass');
    if (f) f.onsubmit = async e => { e.preventDefault(); await API.addClass(document.getElementById('cn').value.trim(), document.getElementById('ct').value, document.getElementById('cl').value); toast(L('새 반을 만들었어요', 'Class created')); admin('classes'); };
  }

  /* ---------- GP staff (운영자): every school, family and payment ---------- */
  const WHY = ['기관 명단 등록 도움', '부모님 문의 응대', '결제·환불 처리', '오류 확인', '이용 도움 연락 (오래 안 씀)'];
  function askWhy(what, next) {
    modal(`<h2>${L('왜 여는지 골라 주세요', 'Why are you opening this?')}</h2><p style="margin:0">${esc(what)}</p>
      <div class="demo-pick">${WHY.map(w => `<button data-why="${w}"><b>${dv(w)}</b></button>`).join('')}</div>
      <p class="note">${L('아이 정보가 있는 화면은 열 때마다 누가·언제·왜 열었는지 기록돼요 (개인정보 보호). 기관과 맺는 위탁 계약에도 적혀요.', 'Every time a screen with children\'s information is opened, who, when and why is written down (privacy rule). The data-processing agreement with each school says so too.')}</p>
      <button class="btn ghost" id="no">${L('취소', 'Cancel')}</button>`);
    document.getElementById('no').onclick = () => { closeModal(); history.back(); };
    $modal.querySelectorAll('[data-why]').forEach(b => b.onclick = async () => { await API.staffOpen(what, b.dataset.why); closeModal(); next(); });
  }
  const gpfDb = () => { try { return JSON.parse(localStorage.getItem('gpf-demo-v2')); } catch (e) { return null; } };

  /* ---------- 이용 기록 (8 Dec 2026): how often families and teachers open the programmes and their materials.
     Real version: each programme sends one line whenever something is opened or finished (who, which material, when, how long).
     Only counts and times are kept: no recordings or pictures of children. Numbers here are made from the ids, so they stay the same. ---------- */
  const hashN = str => { let h = 7; for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) >>> 0; h ^= h >>> 16; h = Math.imul(h, 0x45d9f3b) >>> 0; h ^= h >>> 16; return h >>> 0; };   // mixed, so similar ids give different numbers
  const pick = (key, lo, hi) => lo + hashN(key) % (hi - lo + 1);
  const UPROG = { pbl: 'Start PBL', phonics: 'Let’s Go Readers', math: 'Fresh Math', library: 'GB Magic Library' };
  const UCHIP = { pbl: 'pbl', phonics: 'phonics', math: 'math', library: 'library' };
  const ownedProgs = f => Object.keys(UPROG).filter(id => (id === 'library' ? f.subs.library : (f.subs.gpfis || f.subs[id])));
  // Sample materials per programme: [name, type]. Types: V video, W worksheet, G game/activity, S speaking, B book.
  const UMAT = {
    pbl: [['Month 1 · Lesson 1 미션', 'G'], ['Lesson 1 워크시트', 'W'], ['Lesson 2 미션 영상', 'V'], ['Lesson 2 워크시트', 'W'], ['Lesson 3 미션', 'G'], ['Speech Time (발표 녹음)', 'S'], ['My Speech Book', 'B'], ['Lesson 4 미션 영상', 'V']],
    phonics: [['Ruby 1 · Daily Essay 영상', 'V'], ['Ruby 1 · Alphabet Reading', 'G'], ['Ruby 1 워크시트', 'W'], ['Ruby 1 · Dictation', 'G'], ['Ruby 1 · Speaking Time', 'S'], ['Ruby 1 · Grammar 퀘스트', 'G'], ['Ruby 1 · Library 책', 'B'], ['Ruby 2 · Daily Essay 영상', 'V']],
    math: [['Week 1 · 수업 영상', 'V'], ['Week 1 · 게임', 'G'], ['Week 1 워크시트', 'W'], ['Week 2 · 원 찾기 영상', 'V'], ['Week 2 · 게임', 'G'], ['Week 2 워크시트 5쪽', 'W'], ['Discussion (말하기)', 'S'], ['Week 3 · 수업 영상', 'V']],
    library: [['Reading Book · Level A · 8', 'B'], ['Reading Book · Level B · 8', 'B'], ['Reading Book · Level C · 8', 'B'], ['Workbook · Level B · 8', 'W'], ['My Mate (Gerry가 읽어 주기)', 'S'], ['THINK 과학 영상', 'V'], ['CREATE 활동', 'G'], ['Reading Book · Level B · 7 (지난 번호)', 'B']]
  };
  const UTYPE = { V: () => L('영상', 'Video'), W: () => L('워크시트', 'Worksheet'), G: () => L('활동·게임', 'Activity'), S: () => L('말하기', 'Speaking'), B: () => L('책', 'Book') };
  const DAYS7 = () => [L('월', 'Mon'), L('화', 'Tue'), L('수', 'Wed'), L('목', 'Thu'), L('금', 'Fri'), L('토', 'Sat'), L('일', 'Sun')];
  const uAgo = d => d === null ? '-' : d === 0 ? L('오늘', 'Today') : L(d + '일 전', d + ' days ago');
  const uBars = (vals, labels, cls) => { const m = Math.max(...vals, 1); return `<div class="ubars small">${vals.map((v, i) => `<div class="uweek"><div class="ucol"><i class="${cls}" style="width:22px;height:${Math.round(v / m * 100)}%" title="${v}"></i></div><span>${labels[i]}</span></div>`).join('')}</div>`; };
  // 28 squares for the last four weeks: darker = more use that day
  const uCal = (key, active) => `<div class="ucal">${Array.from({ length: 28 }, (_, i) => { const v = active ? pick(key + 'd' + i, 0, 4) : 0; return `<i class="l${v}" title="${L(28 - i + '일 전', 28 - i + ' days ago')}"></i>`; }).join('')}</div><div class="ucal-key">${L('4주 전', '4 weeks ago')}<span>${L('오늘', 'Today')}</span></div>`;
  const uCalReal = list => { const n = Array(28).fill(0); list.forEach(a => { const d = API.daysAgo(a.d); if (d >= 0 && d < 28) n[27 - d]++; });
    return `<div class="ucal">${n.map((v, i) => `<i class="l${Math.min(4, v)}" title="${L(27 - i ? 27 - i + '일 전' : '오늘', 27 - i ? 27 - i + ' days ago' : 'Today')} · ${v}"></i>`).join('')}</div><div class="ucal-key">${L('4주 전', '4 weeks ago')}<span>${L('오늘', 'Today')}</span></div>`; };
  const justNow = a => a.live && API.daysAgo(a.d) === 0 ? ` <span class="badge ok">${L('방금', 'Just now')}</span>` : '';
  const uMatOpens = (id, i) => pick(id + 'mo' + i, 30, 160);
  const uProgTotal = id => UMAT[id].reduce((a, _, i) => a + uMatOpens(id, i), 0);
  function usageData(o) {
    const raw = API.raw();
    const fams = o.families.map(f => {
      const progs = ownedProgs(f);
      const per = progs.map(id => ({ id, opens: pick(f.id + id, 3, 26), done: pick(f.id + id + 'd', 1, 14), mins: pick(f.id + id + 'm', 20, 190) }));
      const last = progs.length ? (Object.values(f.subs).some(x => x.status === 'cancelled') ? 17 : pick(f.id + 'last', 0, 6)) : null;   // the family that cancelled shows as idle
      const opens = per.reduce((a, x) => a + x.opens, 0);
      const state = !progs.length ? ['muted', L('구독 없음', 'No subscription')] : last >= 14 ? ['warn', L('2주 넘게 안 열었어요', 'Not opened for 2+ weeks')] : opens / progs.length < 6 ? ['warn', L('주 1회 미만', 'Less than weekly')] : ['ok', L('꾸준히 써요', 'Regular')];
      return { f, per, last, opens, state };
    });
    // School teachers: real records from the platform (API.track), last 28 days
    const act = raw.activity.filter(a => API.daysAgo(a.d) < 28);
    const teachers = raw.school.teachers.map(t => {
      const mine = act.filter(a => a.who === t.id), on = t.status === '사용 중' || mine.length > 0;
      return { t, cls: raw.school.classes.filter(c => t.classes.includes(c.id)), on, mine,
        logins: mine.filter(a => a.kind === 'login').length, lessons: mine.filter(a => a.kind === 'lesson').length, files: mine.filter(a => a.kind === 'material').length,
        last: mine.length ? API.daysAgo(mine[0].d) : null, liveToday: mine.filter(a => a.live && API.daysAgo(a.d) === 0).length };
    });
    const otherSch = o.schools.filter(s => s.id !== raw.school.id && s.used > 0).map(s => ({ s, lessons: pick(s.id + 's', 10, 60), files: pick(s.id + 'f', 8, 70), kids: s.used, active: pick(s.id + 'a', Math.round(s.used * .55), s.used) }));
    return { raw, fams, teachers, otherSch, act };
  }
  const uBack = `<a class="back-link" href="#/staff/usage">← ${L('이용 기록', 'Usage')}</a>`;

  // One programme: every material with opens, finishing rate, time, and home/school split
  function usageProg(d, id) {
    const mats = UMAT[id].map(([n, t], i) => {
      const opens = uMatOpens(id, i), kids = Math.round(opens / pick(id + 'mr' + i, 2, 4)), fin = pick(id + 'mf' + i, t === 'V' ? 62 : 45, 96);
      return { n, t, opens, kids, fin, mins: pick(id + 'mm' + i, t === 'V' ? 4 : 6, t === 'B' ? 18 : 14), home: pick(id + 'mh' + i, 35, 80), extra: t === 'V' ? L(`끝까지 본 비율 ${pick(id + 'me' + i, 55, 92)}%`, `watched to the end ${pick(id + 'me' + i, 55, 92)}%`) : t === 'W' ? L(`인쇄 ${pick(id + 'mp' + i, 8, 60)}번`, `printed ${pick(id + 'mp' + i, 8, 60)}×`) : t === 'S' ? L(`녹음 끝낸 아이 ${pick(id + 'ms' + i, 40, 85)}%`, `finished recording ${pick(id + 'ms' + i, 40, 85)}%`) : '' };
    });
    const fams = d.fams.filter(x => x.per.some(p => p.id === id));
    const kidsActive = fams.reduce((a, x) => a + x.f.children.length, 0) + d.teachers.filter(t => t.on).length * 11 + d.otherSch.reduce((a, x) => a + Math.round(x.active / 2), 0);
    const total = mats.reduce((a, m) => a + m.opens, 0);
    const started = 100, half = pick(id + 'h', 70, 85), done = pick(id + 'dn', 45, half - 8);
    const days = Array.from({ length: 7 }, (_, i) => pick(id + 'day' + i, i > 4 ? 20 : 35, i > 4 ? 70 : 95));
    const tod = [pick(id + 't0', 10, 25), pick(id + 't1', 30, 60), pick(id + 't2', 40, 80), pick(id + 't3', 8, 20)];
    const lv = id === 'phonics' ? ['Ruby', 'Sapphire', 'Emerald', 'Diamond'] : ['Level A', 'Level B', 'Level C'];
    return `${uBack}<h1><span class="chip ${UCHIP[id]}" style="font-size:16px;vertical-align:3px">${UPROG[id]}</span> ${L('이용 기록', 'usage')}</h1>
      <p class="sub">${L('2027년 3월 · 가정 + 기관 · 샘플 숫자', 'March 2027 · homes + schools · sample numbers')}</p>
      <div class="grid4">
        <div class="panel stat"><b>${total.toLocaleString()}</b><span>${L('자료를 연 횟수', 'Material opens')}</span></div>
        <div class="panel stat"><b>${kidsActive}</b><span>${L('이번 달 쓴 아이', 'Children active')}</span></div>
        <div class="panel stat"><b>${pick(id + 'avg', 35, 80)}${L('분', ' min')}</b><span>${L('아이 1명 주당 평균 시간', 'Average time per child per week')}</span></div>
        <div class="panel stat"><b>${done}%</b><span>${L('이번 달 내용을 끝낸 아이', 'Finished this month\'s content')}</span></div>
      </div>
      <div class="panel scroll"><h2>${L('자료별', 'Per material')}</h2>
        <table class="utab"><tr><th>${L('자료', 'Material')}</th><th>${L('종류', 'Type')}</th><th class="num">${L('연 횟수', 'Opens')}</th><th class="num">${L('연 아이', 'Children')}</th><th class="num">${L('끝낸 비율', 'Finished')}</th><th class="num">${L('평균 시간', 'Avg time')}</th><th>${L('집 / 기관', 'Home / school')}</th><th>${L('더 보기', 'More')}</th></tr>
        ${mats.map(m => `<tr><td>${dv(m.n)}</td><td><span class="badge muted">${UTYPE[m.t]()}</span></td><td class="num">${m.opens}</td><td class="num">${m.kids}</td>
          <td class="num"><span class="ufin"><i style="width:${m.fin}%"></i></span>${m.fin}%</td><td class="num">${m.mins}${L('분', ' min')}</td>
          <td><span class="usplit"><i style="width:${m.home}%"></i></span><small class="dim">${m.home}% / ${100 - m.home}%</small></td><td class="dim">${m.extra}</td></tr>`).join('')}</table>
        <p class="note" style="margin-top:8px">${L('끝낸 비율이 낮은 자료는 너무 길거나 어려울 수 있어요. 콘텐츠 팀에 알려 주세요.', 'Materials with a low finishing rate may be too long or too hard. Tell the content team.')}</p></div>
      <div class="grid3">
        <div class="panel"><h2>${L('어디까지 했나', 'How far children get')}</h2>
          ${[[L('시작', 'Started'), started], [L('절반', 'Halfway'), half], [L('끝까지', 'Finished'), done]].map(([t, v]) => `<div class="ufun"><span>${t}</span><b><i style="width:${v}%"></i></b><em>${v}%</em></div>`).join('')}</div>
        <div class="panel"><h2>${L('요일별', 'By weekday')}</h2>${uBars(days, DAYS7(), 'u-' + UCHIP[id])}</div>
        <div class="panel"><h2>${L('시간대별', 'By time of day')}</h2>${uBars(tod, [L('아침', 'Morning'), L('낮', 'Day'), L('저녁', 'Evening'), L('밤 9시 후', 'After 9pm')], 'u-' + UCHIP[id])}</div>
      </div>
      <div class="panel"><h2>${L('레벨별 아이 수', 'Children per level')}</h2><table>${lv.map((n, i) => { const v = pick(id + 'lv' + i, 6, 40); return `<tr><td>${n}</td><td style="width:70%"><span class="ufin wide"><i class="u-${UCHIP[id]}" style="width:${Math.round(v / 40 * 100)}%"></i></span></td><td class="num">${v}${L('명', '')}</td></tr>`; }).join('')}</table></div>`;
  }

  // One school teacher: what they opened in class, day by day (the teacher's own use; no child details)
  function usageTeacher(d, tid) {
    const x = d.teachers.find(t => t.t.id === tid);
    if (!x) return uBack;
    const c = x.cls[0];
    const progs = d.raw.school.licence.products;
    const rows = x.mine.filter(a => a.kind !== 'login').slice(0, 14);
    const perProg = progs.map(p => ({ p, n: x.mine.filter(a => a.prog === p && a.kind !== 'login').length }));
    const classKids = c ? d.raw.school.students.filter(k => k.classId === c.id) : [];
    const inWeek = classKids.filter(k => d.act.some(a => a.who === k.id && API.daysAgo(a.d) < 7)).length;
    const plays = c ? d.act.filter(a => a.cls === c.id && a.kind === 'play') : [];
    return `${uBack}<h1>${esc(x.t.name)} <span class="dim" style="font-size:16px;font-weight:400">· ${esc(d.raw.school.name)} · ${c ? esc(c.name) : L('반 없음', 'no class')}</span>${x.liveToday ? ` <span class="badge ok" style="vertical-align:4px">${L('오늘 ' + x.liveToday + '건 새 기록', x.liveToday + ' new today')}</span>` : ''}</h1>
      <p class="sub">${L('선생님이 플랫폼에서 연 자료 · 지난 4주 · 선생님 화면에서 자료를 열면 여기에 바로 보여요', 'What this teacher opened on the platform · last four weeks · appears here as soon as the teacher opens something')}</p>
      ${x.on ? `<div class="grid4">
        <div class="panel stat"><b>${x.logins}</b><span>${L('로그인', 'Log-ins')}</span></div>
        <div class="panel stat"><b>${x.lessons}</b><span>${L('수업 화면 열기', 'Lessons opened')}</span></div>
        <div class="panel stat"><b>${x.files}</b><span>${L('자료 열람 (워크시트·영상)', 'Materials opened')}</span></div>
        <div class="panel stat"><b>${inWeek}/${classKids.length || '-'}</b><span>${L('이번 주 태블릿에 들어온 반 아이', 'Class children on the tablet this week')}</span></div>
      </div>
      <div class="grid2">
        <div class="panel"><h2>${L('지난 4주 접속', 'Last four weeks')}</h2>${uCalReal(x.mine)}</div>
        <div class="panel"><h2>${L('프로그램별 수업', 'Lessons per programme')}</h2><table>${perProg.map(r => `<tr><td><span class="chip ${UCHIP[r.p]}">${UPROG[r.p]}</span></td><td class="num">${r.n}${L('번', '×')}</td><td class="dim">${c && c.months[r.p] ? L('이번 달 열림', 'open this month') : L('닫힘', 'closed')}</td></tr>`).join('')}</table></div>
      </div>
      <div class="panel scroll"><h2>${L('최근 수업 기록', 'Recent lessons')}</h2><table class="utab"><tr><th>${L('언제', 'When')}</th><th>${L('프로그램', 'Programme')}</th><th>${L('자료', 'Material')}</th><th>${L('어떻게', 'How')}</th><th class="num">${L('시간', 'Time')}</th></tr>
        ${rows.map(r => `<tr><td>${uAgo(API.daysAgo(r.d))} ${r.t}${justNow(r)}</td><td><span class="chip ${UCHIP[r.prog]}">${UPROG[r.prog].replace('GB Magic ', '')}</span></td><td>${dv(r.mat)}</td><td>${dv(r.how)}</td><td class="num">${r.mins}${L('분', ' min')}</td></tr>`).join('') || `<tr><td class="dim">${L('기록 없음', 'No records')}</td></tr>`}</table></div>
      <div class="panel"><h2>${L('교실 태블릿', 'Classroom tablet')} <span class="dim" style="font-size:14px;font-weight:400">· ${L('반 전체 횟수만 (아이 이름은 기관 상세에서)', 'class totals only (names are in the school details)')}</span></h2>
        <div class="grid2"><div>${uCalReal(plays)}</div><table>${progs.map(p => `<tr><td><span class="chip ${UCHIP[p]}">${UPROG[p].replace('GB Magic ', '')}</span></td><td class="num">${plays.filter(a => a.prog === p).length}${L('번', '×')}</td></tr>`).join('')}</table></div></div>
      <p class="note">${L('반 아이 한 명 한 명의 진도는 원장님·선생님 화면에 있어요. GP는 필요할 때 기관 상세에서 이유를 남기고 열어요.', 'Each child\'s progress is in the principal\'s and teacher\'s screens. GP opens it from the school details, giving a reason.')}</p>`
      : `<div class="panel"><p style="margin:0">${L('아직 초대를 받아들이지 않아서 기록이 없어요. 원장님께 초대를 다시 보내 달라고 할 수 있어요.', 'Has not accepted the invitation yet, so there is no record. The principal can send the invitation again.')}</p></div>`}`;
  }

  // One family: per child, per programme, plus recent sessions. Opening this asks for a reason first (see staff()).
  function usageFamily(d, fid) {
    const x = d.fams.find(y => y.f.id === fid);
    if (!x) return uBack;
    const kids = x.f.children;
    const sess = x.per.length ? Array.from({ length: 10 }, (_, i) => {
      const k = kids[pick(fid + 'sk' + i, 0, kids.length - 1)], p = x.per[pick(fid + 'sp' + i, 0, x.per.length - 1)].id, m = UMAT[p][pick(fid + 'sm' + i, 0, 7)];
      const fin = pick(fid + 'sf' + i, 0, 3) > 0;
      return { day: x.last + Math.floor(i * 1.7), time: `${pick(fid + 'sh' + i, 16, 20)}:${String(pick(fid + 'sn' + i, 0, 5) * 10).padStart(2, '0')}`, k, p, m: m[0], mins: pick(fid + 'sx' + i, 4, 25), fin };
    }) : [];
    return `${uBack}<h1>${esc(x.f.name)} ${L('님 가정', 'family')} <span class="badge ${x.state[0]}" style="vertical-align:4px">${x.state[1]}</span></h1>
      <p class="sub">${L('아이별 이용 기록 · 2027년 3월 · 이 화면을 연 기록이 열람 기록에 남았어요', 'Usage per child · March 2027 · opening this screen was written to the access log')}</p>
      ${x.per.length ? `<div class="grid2">
        <div class="panel"><h2>${L('지난 4주 접속', 'Last four weeks')}</h2>${uCal(fid, x.last < 14)}${x.last >= 14 ? `<p class="note" style="margin-top:8px">${L(`${x.last}일 동안 안 열었어요. 이용 도움 안내(O-09)를 보내거나 전화해 보세요.`, `Not opened for ${x.last} days. Send the help message (O-09) or call.`)}</p>` : ''}</div>
        <div class="panel"><h2>${L('아이별 · 프로그램별', 'Per child and programme')}</h2><table>
          ${kids.map(k => x.per.map((p, j) => { const pr = (k.progress || {})[p.id] || 0, tot = P.find(q => q.id === p.id) ? P.find(q => q.id === p.id).total : 12; return `<tr>${j ? '<td></td>' : `<td><b>${esc(k.name)}</b> <small class="dim">${k.level ? 'Level ' + k.level : ''}</small></td>`}<td><span class="chip ${UCHIP[p.id]}">${UPROG[p.id].replace('GB Magic ', '')}</span></td><td style="width:34%"><span class="ufin wide"><i class="u-${UCHIP[p.id]}" style="width:${Math.min(100, Math.round(pr / tot * 100))}%"></i></span></td><td class="num">${pr}/${tot}</td><td class="num dim">${pick(fid + k.id + p.id, 10, 120)}${L('분', ' min')}</td></tr>`; }).join('')).join('')}
        </table></div>
      </div>
      <div class="panel scroll"><h2>${L('최근 이용', 'Recent sessions')}</h2><table class="utab"><tr><th>${L('언제', 'When')}</th><th>${L('아이', 'Child')}</th><th>${L('프로그램', 'Programme')}</th><th>${L('자료', 'Material')}</th><th class="num">${L('시간', 'Time')}</th><th>${L('끝냄', 'Finished')}</th></tr>
        ${sess.map(r => `<tr><td>${uAgo(r.day)} ${r.time}</td><td>${esc(r.k.name)}</td><td><span class="chip ${UCHIP[r.p]}">${UPROG[r.p].replace('GB Magic ', '')}</span></td><td>${dv(r.m)}</td><td class="num">${r.mins}${L('분', ' min')}</td><td>${r.fin ? `<span class="badge ok">${L('끝냄', 'Done')}</span>` : `<span class="badge muted">${L('중간에 나감', 'Left early')}</span>`}</td></tr>`).join('')}</table></div>`
      : `<div class="panel"><p style="margin:0">${L('구독한 프로그램이 없어서 이용 기록이 없어요.', 'No subscription, so there is no usage record.')}${x.f.schoolLink ? ' ' + L(`아이는 기관(${esc(x.f.schoolLink)})에서 써요.`, `The child uses it at school (${esc(x.f.schoolLink)}).`) : ''}</p></div>`}
      <p class="note">${L('여기에는 연 횟수·시간·끝냈는지만 있어요. 아이 목소리, 그림, 답한 내용은 모으지 않아요.', 'Only opens, time and whether it was finished. Children\'s voices, drawings and answers are not collected.')}</p>`;
  }

  function usagePage(o, arg = '') {
    const d = usageData(o);
    if (arg.startsWith('prog-')) return usageProg(d, arg.slice(5));
    if (arg.startsWith('teacher-')) return usageTeacher(d, arg.slice(8));
    if (arg.startsWith('fam-')) return usageFamily(d, arg.slice(4));
    const { raw, fams, teachers, otherSch } = d;
    const totalOpens = fams.reduce((a, x) => a + x.opens, 0) + teachers.reduce((a, x) => a + x.lessons + x.files, 0) + otherSch.reduce((a, x) => a + x.lessons + x.files, 0);
    const withSub = fams.filter(x => x.per.length), regular = withSub.filter(x => x.state[0] === 'ok').length, idle = withSub.filter(x => x.last >= 14).length;
    const byProg = Object.keys(UPROG).map(id => ({ id, n: fams.reduce((a, x) => a + ((x.per.find(p => p.id === id) || {}).opens || 0), 0) + teachers.reduce((a, x) => a + (x.on ? pick(x.t.id + id, 2, 9) : 0), 0) }));
    const top = byProg.slice().sort((a, b) => uProgTotal(b.id) - uProgTotal(a.id))[0];
    const weeks = [1, 2, 3, 4].map(w => ({ w, v: Object.keys(UPROG).map(id => ({ id, n: pick('w' + w + id, 6, 40) })) }));
    const wmax = Math.max(...weeks.flatMap(w => w.v.map(x => x.n)));
    const TOPMAT = Object.keys(UMAT).flatMap(id => UMAT[id].map(([n], i) => ({ id, n, v: uMatOpens(id, i) }))).sort((x, y) => y.v - x.v).slice(0, 5);   // same numbers as the programme pages
    const more = L('자세히 ›', 'Details ›');
    return `<h1>${L('이용 기록', 'Usage')}</h1><p class="sub">${L('가정과 선생님이 프로그램과 자료를 얼마나 여는지 · 2027년 3월 · 샘플 숫자 · 이름이나 프로그램을 누르면 자세히 보여요', 'How often families and teachers open the programmes and materials · March 2027 · sample numbers · click a name or programme for details')}</p>
      <div class="grid3">
        <div class="panel stat"><b>${totalOpens.toLocaleString()}</b><span>${L('이번 달 열어본 횟수 (가정 + 기관)', 'Opens this month (homes + schools)')}</span></div>
        <div class="panel stat"><b>${regular}/${withSub.length}</b><span>${L('꾸준히 쓰는 구독 가정', 'Subscribed families using it regularly')}</span></div>
        <div class="panel stat ${idle ? 'alert' : ''}"><b>${idle}</b><span>${L('2주 넘게 안 연 가정 · 연락해 보기', 'Families idle 2+ weeks · worth a call')}</span></div>
      </div>
      <div class="uprogs">${byProg.map(p => `<a class="panel uprog" href="#/staff/usage/prog-${p.id}"><span class="chip ${UCHIP[p.id]}">${UPROG[p.id]}</span><b>${uProgTotal(p.id).toLocaleString()}</b><small>${L('이번 달 연 횟수', 'opens this month')}</small><em>${L('자료별 · 요일별 · 레벨별', 'per material · weekday · level')} ›</em></a>`).join('')}</div>
      <div class="grid2">
        <div class="panel"><h2>${L('주별 열람 (프로그램별)', 'Opens per week, by programme')}</h2>
          <div class="ubars">${weeks.map(w => `<div class="uweek"><div class="ucol">${w.v.map(x => `<i class="u-${UCHIP[x.id]}" style="height:${Math.round(x.n / wmax * 100)}%" title="${UPROG[x.id]} ${x.n}"></i>`).join('')}</div><span>${L(w.w + '주', 'Wk ' + w.w)}</span></div>`).join('')}</div>
          <div class="ulegend">${Object.keys(UPROG).map(id => `<a href="#/staff/usage/prog-${id}"><i class="u-${UCHIP[id]}"></i>${UPROG[id]}</a>`).join('')}</div>
          <p class="note" style="margin-top:8px">${L('이번 달 가장 많이 연 프로그램: ', 'Most opened this month: ')}<b>${UPROG[top.id]}</b></p></div>
        <div class="panel"><h2>${L('많이 연 자료 TOP 5', 'Most opened materials')}</h2><table>
          ${TOPMAT.map((m, i) => `<tr><td class="dim">${i + 1}</td><td><a class="ulink" href="#/staff/usage/prog-${m.id}"><span class="chip ${UCHIP[m.id]}">${UPROG[m.id].replace('GB Magic ', '')}</span> ${dv(m.n)}</a></td><td class="num">${m.v}${L('회', '')}</td></tr>`).join('')}</table></div>
      </div>
      <div class="panel scroll"><h2>${L('가정 (부모님·아이)', 'Families (parents and children)')}</h2>
        <table class="utab"><tr><th>${L('보호자', 'Parent')}</th><th>${L('아이', 'Children')}</th><th>${L('프로그램별 이번 달', 'This month by program')}</th><th class="num">${L('활동 완료', 'Done')}</th><th class="num">${L('학습 시간', 'Time')}</th><th>${L('마지막 접속', 'Last opened')}</th><th>${L('상태', 'Status')}</th><th></th></tr>
        ${fams.map(x => `<tr><td><a class="ulink" href="#/staff/usage/fam-${x.f.id}">${esc(x.f.name)}</a></td><td>${x.f.children.map(c => esc(c.name)).join(', ')}</td>
          <td>${x.per.map(p => `<span class="chip ${UCHIP[p.id]}">${UPROG[p.id].replace('GB Magic ', '')} ${p.opens}${L('회', '×')}</span>`).join(' ') || '<span class="dim">-</span>'}</td>
          <td class="num">${x.per.reduce((a, p) => a + p.done, 0) || '-'}</td><td class="num">${x.per.length ? Math.round(x.per.reduce((a, p) => a + p.mins, 0) / 60 * 10) / 10 + L('시간', ' h') : '-'}</td>
          <td>${uAgo(x.last)}</td><td><span class="badge ${x.state[0]}">${x.state[1]}</span></td><td><a class="ulink" href="#/staff/usage/fam-${x.f.id}">${more}</a></td></tr>`).join('')}</table>
        <p class="note" style="margin-top:8px">${L('한 가정의 아이별 기록을 열 때는 이유를 고르고, 열람 기록에 남아요.', 'Opening one family\'s per-child record asks for a reason and is written to the access log.')}</p></div>
      <div class="panel scroll"><h2>${L('기관 선생님', 'School teachers')} <span class="dim" style="font-size:14px;font-weight:400">· ${esc(raw.school.name)} · ${L('플랫폼 기록과 연결됨 (지난 4주)', 'connected to platform records (last 4 weeks)')}</span></h2>
        <table><tr><th>${L('선생님', 'Teacher')}</th><th>${L('반', 'Class')}</th><th class="num">${L('로그인', 'Log-ins')}</th><th class="num">${L('수업 화면 열기', 'Lessons opened')}</th><th class="num">${L('자료 열람 (워크시트·영상)', 'Materials opened')}</th><th>${L('마지막 접속', 'Last opened')}</th><th></th></tr>
        ${teachers.map(x => `<tr><td><a class="ulink" href="#/staff/usage/teacher-${x.t.id}">${esc(x.t.name)}</a></td><td>${esc(x.cls.map(c => c.name).join(', ') || '-')}</td><td class="num">${x.on ? x.logins : '-'}</td><td class="num">${x.on ? x.lessons : '-'}</td><td class="num">${x.on ? x.files : '-'}</td><td>${x.on ? uAgo(x.last) + (x.liveToday ? ` <span class="badge ok">${L('방금', 'Just now')}</span>` : '') : `<span class="badge warn">${L('아직 로그인 안 함', 'Not logged in yet')}</span>`}</td><td><a class="ulink" href="#/staff/usage/teacher-${x.t.id}">${more}</a></td></tr>`).join('')}</table>
        ${otherSch.length ? `<h2 style="margin-top:18px">${L('다른 기관', 'Other schools')}</h2><table><tr><th>${L('기관', 'School')}</th><th class="num">${L('수업 화면 열기', 'Lessons opened')}</th><th class="num">${L('자료 열람', 'Materials opened')}</th><th class="num">${L('이번 달 쓴 아이', 'Children active')}</th></tr>
          ${otherSch.map(x => `<tr><td>${esc(x.s.name)}</td><td class="num">${x.lessons}</td><td class="num">${x.files}</td><td class="num">${x.active}/${x.kids}</td></tr>`).join('')}</table>` : ''}</div>
      <p class="note">${L('기록하는 것: 프로그램·자료를 연 횟수, 끝낸 활동, 학습 시간, 마지막 접속. 아이 목소리·사진·답 내용은 여기에 모으지 않아요. 부모님은 학습 리포트에서 우리 아이 것만, 원장님은 우리 기관 것만 봐요.', 'Recorded: how often programmes and materials are opened, activities finished, time spent, last opened. Children\'s voices, pictures and answers are not collected here. Parents see only their own child in Learning reports; principals see only their own school.')}</p>`;
  }

  /* ---------- 알림톡 page (관리자 → 공통, 8 Dec 2026). The full message list is platform/content/alimtalk-templates.md.
     Nothing is sent: 보내기 only adds a line to the sample log. GP FRIENDS lines come from the GP FRIENDS sample's own log. ---------- */
  const ATPL = [
    ['O-01', 'online', '학부모', '구독 시작', '첫 결제 직후'], ['O-02', 'online', '학부모', '결제 예정', '결제 3일 전'], ['O-03', 'online', '학부모', '결제 완료', '매달 결제 때'],
    ['O-04', 'online', '학부모', '결제 실패', '카드 결제가 안 됐을 때'], ['O-05', 'online', '학부모', '해지 접수', '해지했을 때'], ['O-06', 'online', '학부모', '새 달 내용 열림', '새 달 내용이 열릴 때 (확인 필요)'],
    ['O-07', 'online', '학부모', '쿠폰 도착', '아이가 목표를 이뤘을 때'], ['O-08', 'online', '학부모', '학습 리포트', '매달 초'], ['O-09', 'online', '학부모', '이용 도움 안내', '2주 동안 안 열었을 때 (확인 필요)'],
    ['O-10', 'online', '학부모', '상담 접수', 'GP INSIGHT 문의를 남겼을 때'], ['O-11', 'online', '학부모', '상담 답변', '답변이 달렸을 때'], ['O-12', 'online', '기관 선생님', '선생님 초대', '원장님이 초대했을 때'],
    ['O-13', 'online', '기관', '견적서 발송', '견적서를 보낼 때'], ['O-14', 'online', '기관', '이용권 시작', '입금 확인 후'], ['O-15', 'online', '기관', '체험 종료 예정', '체험 끝나기 3일 전'],
    ['O-16', 'online', '기관', '이용권 만료 예정', '끝나기 30일 전'], ['O-17', 'online', '상담 선생님', '새 상담 배정', '문의가 배정됐을 때'],
    ['F-01', 'gpf', '학부모', '신청 접수', '신청했을 때'], ['F-02', 'gpf', '학부모', '반에 배정', '반에 들어갔을 때'], ['F-03', 'gpf', '학부모', '수업 확정 + 입금 안내', '반이 확정됐을 때'],
    ['F-04', 'gpf', '학부모', '입금 확인', '입금 확인 후'], ['F-05', 'gpf', '학부모', '수업 전날', '수업 하루 전'], ['F-06', 'gpf', '학부모', '선생님 출발', '선생님이 출발을 누를 때'],
    ['F-07', 'gpf', '학부모', '수업 끝', '수업 기록을 보낼 때'], ['F-08', 'gpf', '학부모', 'GP 채팅 답변', 'GP가 채팅에 답할 때 (링크만)'], ['F-09', 'gpf', '학부모', '취소·합반', '최소 인원이 안 모였을 때'],
    ['F-10', 'gpf', '선생님', '지원 접수', '지원했을 때'], ['F-11', 'gpf', '선생님', '승인', '승인됐을 때'], ['F-12', 'gpf', '선생님', '반 배정', '반을 맡았을 때'], ['F-13', 'gpf', '선생님', '수업 전날', '수업 하루 전'],
    ['N-01', 'notice', L('고른 사람', 'Chosen group'), '운영 안내', L('GP가 직접 보낼 때 (정보만)', 'Sent by GP (information only)')], ['N-02', 'notice', L('한 반', 'One class'), 'GP FRIENDS 반 공지', L('한 반의 학부모·선생님에게', 'To one class')]
  ];
  const AGROUP = { online: () => L('온라인 프로그램', 'Online programmes'), gpf: () => 'GP FRIENDS', notice: () => L('직접 보내기', 'Sent by GP') };
  const ATLOG = [
    ['2027-03-15 09:00', 'O-02 결제 예정', '김지민', 'ok'], ['2027-03-15 08:30', 'O-08 학습 리포트', '김지민', 'ok'], ['2027-03-14 19:12', 'O-11 상담 답변', '이수진', 'ok'],
    ['2027-03-14 10:03', 'O-12 선생님 초대', '강선생님 (해바라기 영어유치원)', 'sms'], ['2027-03-13 07:00', 'O-04 결제 실패', '최민호', 'fail'], ['2027-03-12 10:00', 'N-01 교실 태블릿 점검 안내', '해바라기 영어유치원 원장님·선생님 · 4명', 'ok'], ['2027-03-12 18:20', 'O-15 체험 종료 예정', '도토리 어린이집 윤원장', 'ok'],
    ['2027-03-10 11:45', 'O-10 상담 접수', '김지민', 'ok'], ['2027-03-02 09:05', 'O-01 구독 시작', '김지민', 'ok']
  ];
  const ASTATE = { ok: () => [L('도착', 'Delivered'), 'ok'], sms: () => [L('문자로 보냄', 'Sent as text'), 'warn'], fail: () => [L('실패', 'Failed'), 'bad'] };
  const sentByStaff = () => { try { return JSON.parse(localStorage.getItem('gpdemo.alimtalkSent')) || []; } catch (e) { return []; } };
  function alimtalkTargets(o) {
    const g = gpfDb(), t = [];
    if (g) g.classes.filter(c => c.status !== 'cancel').forEach(c => t.push(['gpf:' + c.id, `GP FRIENDS · ${c.name} (${c.dong})`, c.kids.length + 1, 'N-02', c.name]));
    if (g) t.push(['gpft', L('GP FRIENDS 선생님 전체', 'All GP FRIENDS teachers'), g.teachers.filter(x => x.status === 'active').length, 'N-01']);
    t.push(['subs', L('온라인 프로그램 구독 가정 전체', 'All subscribed families'), o.families.filter(f => Object.keys(f.subs).length).length, 'N-01']);
    t.push(['sch1', L('해바라기 영어유치원 원장님·선생님', '해바라기 영어유치원 principal and teachers'), 1 + API.raw().school.teachers.filter(x => x.status === '사용 중').length, 'N-01']);
    t.push(['schools', L('기관 원장님 전체 (이용·체험 중)', 'All school principals (active or trial)'), o.schools.filter(x => x.used > 0).length, 'N-01']);
    return t;
  }
  function alimtalkPage(o) {
    const g = gpfDb();
    const gLog = g ? g.notices.map(n => [n.at, 'F · ' + n.title, n.to, 'ok', true]) : [];
    const mine = sentByStaff().map(x => [x.at, x.tpl + ' ' + x.title, x.to + ' · ' + x.n + L('명', ''), 'ok']);
    const log = [...mine, ...gLog, ...ATLOG];
    const base = 1240, sent = base + log.length, failed = 6;
    const targets = alimtalkTargets(o);
    return `<h1>${L('알림톡', 'KakaoTalk notices')}</h1><p class="sub">${L('온라인 프로그램과 GP FRIENDS가 같은 카카오 채널(GPEIS)로 보내요 · 2027년 3월 · 샘플 숫자', 'Online programmes and GP FRIENDS send from one Kakao channel (GPEIS) · March 2027 · sample numbers')}</p>
      <div class="grid3">
        <div class="panel stat"><b>${sent.toLocaleString()}</b><span>${L('이번 달 보낸 알림톡', 'Sent this month')}</span></div>
        <div class="panel stat ${failed ? 'alert' : ''}"><b>${failed}</b><span>${L('실패 · 번호 확인 필요 (일부는 문자로 대신 보냄)', 'Failed · check numbers (some sent as text)')}</span></div>
        <div class="panel stat"><b>${won(sent * 10)}</b><span>${L('이번 달 비용 (건당 약 ₩10, 확인 필요)', 'Cost this month (about ₩10 each, to check)')}</span></div>
      </div>
      <div class="grid2">
        <div class="panel"><h2>${L('보내기', 'Send a notice')}</h2>
          <form id="atF" class="adm-form at-form">
            <label>${L('받는 사람', 'To')}<select name="to">${targets.map(([v, n, c]) => `<option value="${v}">${esc(n)} · ${c}${L('명', '')}</option>`).join('')}</select></label>
            <label>${L('제목', 'Title')}<input name="title" value="${L('3월 1일 공휴일 휴강', 'No lessons on 1 March (holiday)')}"></label>
            <label>${L('내용', 'Message')}<textarea name="body" rows="3">${L('3월 1일(월)은 공휴일이라 수업이 없어요. 보강 날짜는 GP 채팅과 공지로 알려드릴게요.', 'There are no lessons on Monday 1 March (holiday). We will share the make-up date in the class chat.')}</textarea></label>
            <div class="at-prev"><div class="at-head">${L('알림톡 도착', 'KakaoTalk notice')}</div><div class="at-body" id="atPrev"></div></div>
            <p class="note" id="atCount" style="margin:0"></p>
            <button class="btn primary big" type="submit">${L('보내기 (샘플: 실제로 보내지 않음)', 'Send (sample: nothing is sent)')}</button>
          </form>
          <p class="note">${L('알림톡에는 정보만 담아요. 새 반 소식·할인·이벤트는 광고 메시지로, 마케팅 수신에 동의한 분에게만 보내요.', 'Notices carry information only. New classes, discounts and events go as ad messages, only to people who agreed to marketing.')}</p></div>
        <div class="panel"><h2>${L('보낸 기록', 'Sent')}</h2><table class="at-log">
          <tr><th>${L('보낸 때', 'When')}</th><th>${L('메시지', 'Message')}</th><th>${L('받는 사람', 'To')}</th><th>${L('결과', 'Result')}</th></tr>
          ${log.slice(0, 14).map(([at, t, to, st, isG]) => { const [lab, cls] = ASTATE[st](); return `<tr><td class="dim">${esc(String(at).replace(/^2027-/, ''))}</td><td>${isG ? '<span class="chip gpfis">GP FRIENDS</span> ' : ''}${esc(t)}</td><td>${esc(to)}</td><td><span class="badge ${cls}">${lab}</span></td></tr>`; }).join('')}</table>
          <p class="note" style="margin-top:8px">${L('받는 사람 전화번호는 여기에 보이지 않아요. 기록은 1년 보관 (확인 필요).', 'Phone numbers are not shown here. Kept for one year (to check).')}</p></div>
      </div>
      <details class="panel at-tpl" open><summary><h2 style="display:inline">${L('템플릿', 'Templates')} <span class="dim" style="font-size:14px;font-weight:400">· ${ATPL.length}${L('개 · 12월 말 카카오에 한꺼번에 승인 신청', ' · all go to Kakao for approval in late December')}</span></h2></summary>
        <table class="utab"><tr><th>${L('번호', 'No.')}</th><th>${L('구분', 'Group')}</th><th>${L('이름', 'Name')}</th><th>${L('받는 사람', 'To')}</th><th>${L('보내는 때', 'Sent when')}</th><th>${L('카카오 승인', 'Kakao approval')}</th></tr>
        ${ATPL.map(([id, gr, to, n, when]) => `<tr><td class="dim">${id}</td><td>${AGROUP[gr]()}</td><td><b>${n}</b></td><td>${esc(to)}</td><td class="dim">${esc(when)}</td><td><span class="badge muted">${L('신청 전', 'Not sent yet')}</span></td></tr>`).join('')}</table>
        <p class="note" style="margin-top:8px">${L('문구 초안: platform/content/alimtalk-templates.md', 'Draft wording: platform/content/alimtalk-templates.md')}</p></details>`;
  }
  function bindAlimtalk(o) {
    const f = document.getElementById('atF'); if (!f) return;
    const targets = alimtalkTargets(o);
    const upd = () => {
      const t = targets.find(x => x[0] === f.to.value) || targets[0];
      const head = t[3] === 'N-02' ? `[GP FRIENDS] ${t[4]} ${L('안내', 'notice')}: ` : `[GPEIS] ${f.title.value} ${L('안내드려요.', '')}\n`;
      document.getElementById('atPrev').textContent = head + f.body.value;
      document.getElementById('atCount').innerHTML = L(`템플릿 ${t[3]} · <b>${t[2]}명</b>에게 · 약 ${won(t[2] * 10)}`, `Template ${t[3]} · to <b>${t[2]}</b> people · about ${won(t[2] * 10)}`);
    };
    f.oninput = upd; f.onchange = upd; upd();
    f.onsubmit = e => {
      e.preventDefault();
      const t = targets.find(x => x[0] === f.to.value) || targets[0];
      const list = sentByStaff(); const d = new Date();
      list.unshift({ at: '2027-03-15 ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), tpl: t[3], title: f.title.value, to: t[1], n: t[2] });
      try { localStorage.setItem('gpdemo.alimtalkSent', JSON.stringify(list)); } catch (err) {}
      if (t[0] === 'sch1' || t[0] === 'schools') API.addSchoolNotice({ title: f.title.value, body: f.body.value });   // also shows as a banner on the principal's and teachers' screens
      toast(L(`${t[2]}명에게 보낸 것으로 기록했어요 (샘플이라 실제로 보내지 않았어요)`, `Logged as sent to ${t[2]} people (sample: nothing was sent)`));
      render(true);
    };
  }

  const shown = new Set();
  let admSideTop = 0;
  /* ---------- 지사 관리자 (9 Dec 2026): too many areas for 본사 alone, so each 지사 looks after its own 구 ---------- */
  const CAN = [['approve', L('새 선생님 승인', 'Approve new teachers')], ['settle', L('GP FRIENDS 정산 보기', 'See GP FRIENDS settlement')], ['notify', L('알림톡 보내기 (우리 지역)', 'Send KakaoTalk notices (own area)')]];
  const BR_ST = { on: [L('운영 중', 'Running'), 'ok'], ready: [L('준비 중', 'Getting ready'), 'muted'], off: [L('멈춤', 'Stopped'), 'warn'] };
  const shortArea = a => a.replace(/^서울특별시 /, '').replace(/^(\S+?)(특별자치시|특별자치도|광역시|특별시|통합특별시)$/, '$1 전체').replace(/^(\S+도)$/, '$1 전체');
  // A 지사 holds whole 시·군·구 (the 256 units in regions.js); in a small or new region it can hold a whole 시/도 at first.
  const areaChips = areas => { const by = {}; areas.forEach(a => { const s = a.split(' ')[0]; (by[s] = by[s] || []).push(a === s ? L('전체', 'all') : a.slice(s.length + 1)); }); return Object.entries(by).map(([s, gs]) => `<span class="dim" style="font-size:12px">${s.replace(/(특별자치시|특별자치도|광역시|특별시|통합특별시)$/, '')}</span> ${gs.join(', ')}`).join('<br>'); };
  const unitsOf = s => (R.gu[s] || []).length ? R.gu[s].map(g => s + ' ' + g) : [s];
  async function branchSummary(o, gWait) {
    const { items } = await API.allInquiries();
    const bs = API.branches(), has = (b, a) => API.inArea(b.areas, a), who = q => bs.find(b => b.status === 'on' && has(b, q.sido + ' ' + q.gu));
    return `<div class="panel scroll"><h2>${L('지사별', 'By branch')} <a class="dim" style="font-size:13px;font-weight:400;margin-left:8px" href="#/staff/branches">${L('지사 관리자 →', 'Branch admins →')}</a></h2><table><tr><th>${L('지사', 'Branch')}</th><th>${L('맡은 구', 'Districts')}</th><th class="num">${L('기관', 'Schools')}</th><th class="num">${L('기다리는 문의', 'Inquiries waiting')}</th><th class="num">${L('기다리는 GP FRIENDS 채팅', 'GP FRIENDS chats waiting')}</th><th>${L('상태', 'Status')}</th></tr>
      ${bs.map(b => `<tr><td><b>${esc(b.name)}</b></td><td>${areaChips(b.areas)}</td><td class="num">${o.schools.filter(x => has(b, x.area)).length}</td><td class="num">${items.filter(q => q.status === 'new' && has(b, q.sido + ' ' + q.gu)).length}</td><td class="num">${has(b, '서울특별시 송파구') ? gWait : 0}</td><td><span class="badge ${BR_ST[b.status][1]}">${BR_ST[b.status][0]}</span></td></tr>`).join('')}
      <tr><td><b>${L('본사 직접', 'Head office')}</b></td><td class="dim">${L('지사가 없는 지역', 'Areas with no branch')}</td><td class="num">${o.schools.filter(x => !bs.some(b => b.status === 'on' && has(b, x.area))).length}</td><td class="num">${items.filter(q => q.status === 'new' && !who(q)).length}</td><td class="num">-</td><td></td></tr></table></div>`;
  }
  function branchesPage(o) {
    const bs = API.branches();
    return `<h1>${L('지사 관리자', 'Branch admins')}</h1><p class="sub">${L('지역이 많아서 구마다 지사가 맡아요. 지사는 자기 구의 기관·문의·GP FRIENDS를 직접 관리하고, 본사는 여기서 모두 보고 지사를 더하고, 바꾸고, 지워요.', 'There are too many areas for head office alone, so each branch looks after its districts: schools, inquiries and GP FRIENDS. Head office sees everything here and adds, changes or removes branches.')}</p>
    <div class="panel scroll"><h2>${L('지사', 'Branches')} ${bs.length} <button class="btn primary" id="brAdd" style="margin-left:8px">+ ${L('지사 추가', 'Add a branch')}</button></h2>
      <table class="brtab"><tr><th>${L('지사', 'Branch')}</th><th>${L('지사장 · 연락처', 'Manager · contact')}</th><th>${L('맡은 구', 'Districts')}</th><th>${L('할 수 있는 일', 'Can do')}</th><th>${L('상태', 'Status')}</th><th></th></tr>
      ${bs.map(b => `<tr><td><b>${esc(b.name)}</b></td><td>${esc(b.boss)}<br><span class="dim" style="font-size:12px">${esc(b.contact)}</span></td><td style="font-size:13px;line-height:1.6">${areaChips(b.areas)}</td>
        <td style="font-size:12.5px">${CAN.map(([k, n]) => `<div>${b.can[k] ? '✓' : '<span class="dim">✕</span>'} ${b.can[k] ? n : `<span class="dim">${n}</span>`}</div>`).join('')}</td>
        <td><span class="badge ${BR_ST[b.status][1]}">${BR_ST[b.status][0]}</span></td><td style="white-space:nowrap"><button class="btn" data-br-edit="${b.id}">${L('바꾸기', 'Change')}</button> <button class="btn ghost" data-br-del="${b.id}">${L('지우기', 'Remove')}</button></td></tr>`).join('')}</table></div>
    <div class="panel scroll"><h2>${L('전국 · 시/도별로 지사가 맡은 곳', 'All of Korea · coverage by city and province')}</h2><table><tr><th>${L('시/도', 'City / province')}</th><th>${L('지사', 'Branches')}</th><th>${L('지사가 맡은 시·군·구', 'Districts with a branch')}</th></tr>
      ${R.sido.map(s => { const u = unitsOf(s), on = bs.filter(b => b.status !== 'off' && u.some(a => API.inArea(b.areas, a))), n = u.filter(a => on.some(b => API.inArea(b.areas, a))).length;
        return `<tr><td>${s}</td><td>${on.map(b => `${esc(b.name)}${b.status === 'ready' ? ` <span class="dim">(${L('준비 중', 'getting ready')})</span>` : ''}`).join(', ') || `<span class="dim">${L('없음 · 본사가 직접', 'None · head office')}</span>`}</td><td><div class="prog"><span class="bar"><i style="width:${Math.round(n / u.length * 100)}%"></i></span>${n}/${u.length}</div></td></tr>`; }).join('')}</table>
      <p class="note" style="margin-top:10px">${L('시·군·구 하나는 지사 하나만 맡아요. 지사가 없는 곳의 문의와 신청은 본사가 직접 받아요.', 'Each district belongs to one branch only. Inquiries and sign-ups from places with no branch come to head office.')}</p></div>
    <div class="panel"><h2>${L('본사만 하는 일', 'Head office only')}</h2><p style="margin:0;line-height:1.8">${L('가격 정하기 · 가정 회원과 결제·환불 · 데이터 보기 · 열람 기록 · 지사 추가·변경·삭제. 새 선생님 승인, 정산, 알림톡은 지사마다 켜고 끌 수 있어요.', 'Setting prices · home families, payments and refunds · data · access log · adding, changing and removing branches. Approving teachers, settlement and KakaoTalk notices can be switched on or off per branch.')}</p></div>`;
  }
  function branchForm(b) {
    const others = API.branches().filter(x => x.id !== (b && b.id));
    const sel = new Set(b ? b.areas : []);
    modal(`<h2>${b ? L('지사 바꾸기', 'Change branch') : L('지사 추가', 'Add a branch')}</h2>
      <form id="brF" class="adm-form" style="max-width:none">
        <label>${L('지사 이름', 'Branch name')}<input name="name" value="${esc(b ? b.name : '')}" placeholder="${L('예: 노원지사', 'e.g. 노원지사')}" required></label>
        <label>${L('지사장', 'Manager')}<input name="boss" value="${esc(b ? b.boss : '')}"></label>
        <label>${L('로그인 이메일', 'Log-in e-mail')}<input name="contact" value="${esc(b ? b.contact : '')}" placeholder="nowon@gpeis.co.kr"></label>
        <label>${L('상태', 'Status')}<select name="status">${Object.entries(BR_ST).map(([k, v]) => `<option value="${k}" ${b && b.status === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>
        <div><b style="font-size:13px">${L('맡을 지역', 'Areas')}</b> <span class="dim" style="font-size:12px">${L('시/도를 고르고 시·군·구를 눌러요 · 줄무늬 = 다른 지사가 맡은 곳 (고를 수 없어요)', 'Pick a city/province, then tap districts · striped = another branch has it (cannot pick)')}</span>
          <div class="form-row" style="margin:6px 0"><select id="brSido">${R.sido.map(s => `<option>${s}</option>`).join('')}</select><button type="button" class="btn" id="brAll"></button></div>
          <div id="brMap"></div><div id="brPicked" style="margin-top:8px;font-size:13px;line-height:1.7"></div></div>
        <div>${CAN.map(([k, n]) => `<label class="switch" style="display:flex;gap:6px;margin:4px 0"><input type="checkbox" name="can-${k}" ${b && b.can[k] ? 'checked' : ''}> ${n}</label>`).join('')}</div>
        <div class="err" id="brErr" style="color:var(--warn)"></div>
        <div class="form-row"><button class="btn primary" type="submit">${L('저장', 'Save')}</button><button class="btn ghost" type="button" id="brNo">${L('취소', 'Cancel')}</button></div></form>`);
    const taken = a => others.some(x => x.status !== 'off' && (API.inArea(x.areas, a) || x.areas.some(y => y.startsWith(a + ' '))));
    const sidoSel = document.getElementById('brSido');
    if (b && b.areas.length) sidoSel.value = b.areas[0].split(' ')[0];
    const draw = () => {
      const s = sidoSel.value, whole = sel.has(s), units = unitsOf(s);
      const cls = g => { const a = s + ' ' + g; return (whole || sel.has(a) ? 'picked' : '') + (taken(a) ? ' taken' : ''); };
      document.getElementById('brMap').innerHTML = !(R.gu[s] || []).length ? `<p class="dim" style="margin:4px 0">${L('시·군·구가 없는 곳이라 "전체"로 맡아요.', 'No districts here: it is taken as a whole.')}</p>` : s === '서울특별시' ? seoulMap(cls, null) : R.tiles[s] ? areaMap(s, cls, null) : `<div class="chips">${R.gu[s].map(g => `<button type="button" class="tile-gu ${cls(g)}" data-gu="${g}">${g}</button>`).join('')}</div>`;
      const allBtn = document.getElementById('brAll');
      allBtn.textContent = whole ? L(`${s} 전체 빼기`, `Remove all of ${s}`) : L(`${s} 전체 맡기`, `Take all of ${s}`);
      allBtn.disabled = !whole && taken(s);
      document.querySelectorAll('#brMap [data-gu]').forEach(t => t.onclick = () => {
        const a = s + ' ' + t.dataset.gu; if (taken(a)) { toast(L('다른 지사가 맡은 곳이에요', 'Another branch has this area')); return; }
        if (whole) { sel.delete(s); units.forEach(u => u !== a && sel.add(u)); } else sel.has(a) ? sel.delete(a) : sel.add(a);
        draw();
      });
      document.getElementById('brPicked').innerHTML = sel.size ? areaChips([...sel]) : `<span class="dim">${L('아직 고른 지역이 없어요', 'No areas picked yet')}</span>`;
    };
    sidoSel.onchange = draw;
    document.getElementById('brAll').onclick = () => { const s = sidoSel.value; if (sel.has(s)) sel.delete(s); else { [...sel].forEach(a => a.startsWith(s + ' ') && sel.delete(a)); sel.add(s); } draw(); };
    draw();
    document.getElementById('brNo').onclick = closeModal;
    document.getElementById('brF').onsubmit = e => {
      e.preventDefault(); const fd = new FormData(e.target);
      const areas = [...sel];
      if (!fd.get('name').trim() || !areas.length) { document.getElementById('brErr').textContent = L('이름과 맡을 구를 하나 이상 골라 주세요.', 'Give a name and pick at least one district.'); return; }
      API.saveBranch({ id: b && b.id, name: fd.get('name').trim(), boss: fd.get('boss').trim() || '-', contact: fd.get('contact').trim() || '-', status: fd.get('status'), areas, can: Object.fromEntries(CAN.map(([k]) => [k, !!fd.get('can-' + k)])) });
      closeModal(); toast(L('저장했어요', 'Saved')); staff('branches');
    };
  }
  function bindBranches() {
    const add = document.getElementById('brAdd'); if (add) add.onclick = () => branchForm(null);
    $app.querySelectorAll('[data-br-edit]').forEach(x => x.onclick = () => branchForm(API.branches().find(b => b.id === x.dataset.brEdit)));
    $app.querySelectorAll('[data-br-del]').forEach(x => x.onclick = () => {
      const b = API.branches().find(y => y.id === x.dataset.brDel);
      modal(`<h2>${L(`${esc(b.name)}를 지울까요?`, `Remove ${esc(b.name)}?`)}</h2><p style="margin:0">${L('지사 관리자는 더 이상 로그인할 수 없고, 이 지역의 문의와 신청은 본사로 와요. 기관·가정·반 기록은 그대로 남아요.', 'The branch admin can no longer log in, and this area\'s inquiries and sign-ups come to head office. School, family and class records stay.')}</p>
        <button class="btn primary big" id="yes">${L('지우기', 'Remove')}</button><button class="btn ghost" id="no">${L('취소', 'Cancel')}</button>`);
      document.getElementById('no').onclick = closeModal;
      document.getElementById('yes').onclick = () => { API.removeBranch(b.id); closeModal(); toast(L('지웠어요', 'Removed')); staff('branches'); };
    });
  }
  async function staff(tab = '', arg) {
    const o = await API.staffOverview();
    if (tab === 'friends') tab = 'gpf';   // older link
    // 지사 관리자 (9 Dec 2026): same site, but only its own 구 and only what 본사 lets it do.
    const ses = API.session() || {}, br = ses.branch ? API.branches().find(b => b.id === ses.branch) : null;
    // a 지사 that 본사 removed or stopped is logged out at once (never falls back to 본사 view)
    if (ses.branch && (!br || br.status !== 'on')) { await API.logout(); toast(L('이 지사 계정은 지금 쓸 수 없어요', 'This branch account is not active')); return adminLoginPage(); }
    const mine = area => !br || API.inArea(br.areas, area);
    if (br) { o.schools = o.schools.filter(x => mine(x.area)); }
    // One menu in three sections (8 Dec 2026). GP FRIENDS pages show the GP FRIENDS admin screens without their own menu.
    const g = gpfDb();
    const gpfNew = g ? g.requests.filter(r => r.status === 'new').length : 0, gpfWait = g ? g.teachers.filter(t => t.status === 'pending').length : 0;
    const MENU = [
      [L('온라인 프로그램', 'Online programmes'), [['', L('한눈에 보기', 'Overview')], ['usage', L('이용 기록', 'Usage')], ['schools', L('기관', 'Schools')], ['families', L('가정 회원', 'Families')], ['payments', L('결제', 'Payments')], ['consults', L('GP INSIGHT 문의', 'GP INSIGHT inquiries')]]],
      ['GP FRIENDS', [['gpf', L('오늘', 'Today')], ['gpf-classes', L('반 관리', 'Classes')], ['gpf-inbox', L('신청함', 'Sign-ups'), gpfNew], ['gpf-families', L('학부모·아이', 'Families')], ['gpf-teachers', L('선생님', 'Teachers'), gpfWait], ['gpf-chats', L('GP 채팅', 'GP chat')], ['gpf-board', L('공지사항', 'Notices')], ['gpf-money', L('정산', 'Settlement')]]],
      [L('공통', 'Shared'), [['alimtalk', L('알림톡', 'KakaoTalk notices')], ['log', L('열람 기록', 'Access log')], ['data', L('데이터 보기', 'Data')]]]
    ];
    if (br) {   // 본사 keeps 가정 회원·결제·이용 기록·열람 기록·데이터·지사 관리; 정산 and 알림톡 only if 본사 allows
      MENU[0][1] = MENU[0][1].filter(([k]) => ['', 'schools', 'consults'].includes(k));
      MENU[1][1] = MENU[1][1].filter(([k]) => k !== 'gpf-money' || br.can.settle);
      MENU[2][1] = MENU[2][1].filter(([k]) => k === 'alimtalk' && br.can.notify);
      if (!MENU[2][1].length) MENU.pop();
      const ok = MENU.flatMap(([, items]) => items.map(([k]) => k));
      if (tab && !ok.includes(tab) && !(tab === 'school' && o.schools.some(x => x.id === arg))) tab = '';
    } else MENU[2][1].push(['branches', L('지사 관리자', 'Branch admins')]);
    const isOn = k => k === tab || (k === 'schools' && tab === 'school') || (k === 'families' && tab === 'family');
    const side = `<aside class="side adm-side"><div class="who">${br ? `<b>${esc(br.name)}</b>${br.areas.map(shortArea).join(' · ')} · ${L('지사 관리자', 'branch admin')}` : `<b>${L('GP 본사', 'GP head office')}</b>${L('관리자 · 2단계 로그인', 'Admin · two-step log-in')}`}</div>
      ${MENU.map(([h, items]) => `<div class="side-h">${h}</div>${items.map(([k, n, b]) => `<a href="#/staff${k ? '/' + k : ''}" class="${isOn(k) ? 'on' : ''}">${n}${b ? ` <span class="badge warn">${b}</span>` : ''}</a>`).join('')}`).join('')}</aside>`;
    const allReceipts = o.families.flatMap(f => f.receipts.map(r => ({ ...r, fam: f.name, famId: f.id })));
    const pname = id => prod(id).name.replace('GB Magic ', '');
    const famSubs = f => [...P, prod('gpfis')].filter(p => f.subs[p.id]).map(p => `<span class="chip ${p.id}">${pname(p.id)}${f.subs[p.id].status === 'cancelled' ? L(' (해지 예약)', ' (cancelled)') : ''}</span>`).join(' ') || `<span class="dim">${L('없음', 'None')}</span>`;
    let body = '';
    const gq = g ? g.gpchat || {} : {}, gWait = Object.keys(gq).filter(id => { const m = gq[id].slice(-1)[0]; return m && m.by !== 'gp'; }).length;
    const inSongpa = !br || API.inArea(br.areas, '서울특별시 송파구');   // sample GP FRIENDS data is all in 송파구
    if (!tab && br) {
      const { items } = await API.allInquiries(), myQ = items.filter(q => mine(q.sido + ' ' + q.gu));
      body = `<h1>${esc(br.name)} ${L('한눈에 보기', 'overview')}</h1><p class="sub">${br.areas.join(' · ')} · ${L('지사장', 'manager')} ${esc(br.boss)}</p>
      <div class="grid3">
        <a class="panel stat" href="#/staff/consults"><b>${myQ.filter(q => q.status === 'new').length}</b><span>${L('답을 기다리는 GP INSIGHT 문의', 'GP INSIGHT inquiries waiting')}</span></a>
        <a class="panel stat" href="#/staff/gpf-chats"><b>${inSongpa ? gWait : 0}</b><span>${L('답을 기다리는 GP FRIENDS 채팅', 'GP FRIENDS chats waiting')}</span></a>
        <a class="panel stat" href="#/staff/gpf-inbox"><b>${inSongpa ? gpfNew : 0}</b><span>${L('GP FRIENDS 새 신청', 'New GP FRIENDS sign-ups')}</span></a>
        <a class="panel stat" href="#/staff/schools"><b>${o.schools.length}</b><span>${L('우리 지역 기관', 'Schools in our area')}</span></a>
        <a class="panel stat" href="#/staff/gpf-teachers"><b>${inSongpa && g ? g.teachers.filter(t => t.status === 'active').length : 0}</b><span>${L('우리 지역 GP FRIENDS 선생님', 'GP FRIENDS teachers here')}</span></a>
      </div>
      <div class="panel"><h2>${L('지사가 할 수 있는 일', 'What this branch can do')}</h2><p style="margin:0;line-height:1.8">${L('우리 구의 기관, GP INSIGHT 문의, GP FRIENDS 반·신청·학부모·선생님·GP 채팅·공지를 직접 맡아요.', 'Look after our districts\' schools, GP INSIGHT inquiries, and GP FRIENDS classes, sign-ups, families, teachers, GP chat and notices.')}
        ${br.can.approve ? '' : `<br><span class="dim">${L('새 선생님 승인은 본사가 해요.', 'New teachers are approved by head office.')}</span>`}${br.can.settle ? '' : `<br><span class="dim">${L('정산은 본사가 해요.', 'Settlement is done by head office.')}</span>`}
        <br><span class="dim">${L('가정 회원·결제·데이터·지사 관리는 본사만 봐요.', 'Home families, payments, data and branch management are head office only.')}</span></p></div>`;
    } else if (!tab) {
      const active = o.families.reduce((a, f) => a + Object.values(f.subs).filter(s => s.status === 'active').length, 0);
      body = `<h1>${L('온라인 프로그램 한눈에 보기', 'Online programmes overview')}</h1><p class="sub">${L('2027년 3월 · 샘플 숫자', 'March 2027 · sample numbers')}</p>
      <div class="grid3">
        <div class="panel stat"><b>${o.families.length}</b><span>${L('가정 회원', 'Families')}</span></div>
        <div class="panel stat"><b>${active}</b><span>${L('개인 구독 (상품 기준)', 'Home subscriptions (per product)')}</span></div>
        <div class="panel stat"><b>${o.schools.length}</b><span>${L('기관 (이용·체험·견적)', 'Schools (active, trial, quote)')}</span></div>
        <div class="panel stat"><b>${o.schools.reduce((a, s) => a + s.used, 0)}</b><span>${L('기관 원생 자리 사용', 'School seats used')}</span></div>
        <div class="panel stat"><b>${won(allReceipts.reduce((a, r) => a + r.amount, 0))}</b><span>${L('이번 달 개인 결제', 'Home payments this month')}</span></div>
        <div class="panel stat"><b>${o.schools.filter(s => s.paid === '입금 전').length}</b><span>${L('입금 기다리는 기관', 'Schools not paid yet')}</span></div>
      </div>
      <div class="panel"><h2>${L('할 일', 'To do')}</h2><table>
        ${o.schools.filter(s => s.paid === '입금 전').map(s => `<tr><td>${s.name}</td><td>${L('견적 보냄 · 입금 확인 후 이용권 켜기', 'Quote sent · switch the licence on when paid')}</td></tr>`).join('')}
        ${o.schools.filter(s => s.status.startsWith('무료')).map(s => `<tr><td>${s.name}</td><td>${dv(s.status)} · ${L('구매 안내 연락', 'contact about buying')}</td></tr>`).join('')}
        ${o.families.filter(f => Object.values(f.subs).some(x => x.status === 'cancelled')).map(f => `<tr><td>${f.name}</td><td>${L('해지 예약 · 이유 확인 (선택)', 'Cancelled · ask why (optional)')}</td></tr>`).join('')}</table></div>
      ${await branchSummary(o, gWait)}`;
    } else if (tab === 'schools') {
      body = `<h1>${L('기관', 'Schools')}</h1><p class="sub">${L('기관을 만들고, 이용권(상품·자리·기간)을 켜고, 입금을 확인해요.', 'Create schools, switch licences on (products, seats, period) and check payments.')}</p>
      <div class="panel scroll"><table><tr><th>${L('기관', 'School')}</th><th>${L('담당', 'Contact')}</th><th>${L('상품', 'Products')}</th><th class="num">${L('자리', 'Seats')}</th><th>${L('상태', 'Status')}</th><th>${L('입금', 'Payment')}</th><th>${L('이용 끝', 'Ends')}</th></tr>
      ${o.schools.map(s => `<tr><td><a href="#/staff/school/${s.id}">${s.name}</a></td><td>${s.admin}</td><td>${s.products.map(id => `<span class="chip ${id}">${pname(id)}</span>`).join(' ')}</td><td class="num">${s.used}/${s.seats}</td><td>${dv(s.status)}</td><td>${s.paid === '입금 완료' ? `<span class="badge ok">${dv(s.paid)}</span>` : s.paid === '입금 전' ? `<span class="badge warn">${dv(s.paid)}</span>` : '-'}</td><td>${s.to}</td></tr>`).join('')}</table></div>
      <div class="panel"><h2>${L('새 기관 만들기', 'New school')}</h2><div class="form-row"><input placeholder="${L('기관 이름', 'School name')}"><input placeholder="${L('원장님 이메일 또는 휴대폰', 'Principal\'s email or phone')}"><button class="btn primary" data-x>${L('만들고 원장님 초대', 'Create and invite the principal')}</button></div>
      <p class="note" style="margin-top:10px">${L('GP가 기관과 원장님 계정을 만들면, 원장님이 선생님을 초대하고 원생을 넣어요. 3월에는 GP가 엑셀 명단으로 대신 넣어 드려요.', 'GP creates the school and the principal\'s account; the principal then invites teachers and adds children. In March, GP loads the children from an Excel list.')}</p></div>`;
    } else if (tab === 'school') {
      const key = 'school:' + arg, nm = o.schools.find(s => s.id === arg).name;
      if (!shown.has(key)) { askWhy(L(`${nm} 상세 정보 (원생 명단 포함)`, `${nm} details (including the children list)`), () => { shown.add(key); staff('school', arg); }); return; }
      if (arg !== 'sch1') { body = `<a href="#/staff/schools" class="dim">← ${L('기관', 'Schools')}</a><h1>${nm}</h1><p class="note">${L('샘플에서는 해바라기 영어유치원만 자세히 채워져 있어요.', 'In the sample only 해바라기 영어유치원 is filled in.')}</p>`; }
      else {
        const sch = await API.school(), act = API.activity(), off = sch.licence.state === 'paused';
        const plays = act.filter(a => a.kind === 'play' || (a.kind === 'login' && a.who.startsWith('s'))).slice(0, 8);
        const kidName = id => (sch.students.find(k => k.id === id) || {}).name || id;
        body = `<a href="#/staff/schools" class="dim">← ${L('기관', 'Schools')}</a><h1>${sch.name} ${off ? `<span class="badge warn" style="vertical-align:4px">${L('이용 멈춤', 'Paused')}</span>` : `<span class="badge ok" style="vertical-align:4px">${L('이용 중', 'Active')}</span>`}</h1><p class="sub">${L('원장님', 'Principal')} ${sch.admin} · ${L('이용권', 'Licence')} ${sch.licence.from} ~ ${sch.licence.to} · ${L('자리', 'Seats')} ${sch.licence.used}/${sch.licence.seats}</p>
        <div class="panel lic-panel"><div><h2 style="margin:0 0 4px">${L('이용권', 'Licence')}</h2><span class="dim">${off ? L('멈춤 · 원장님·선생님 화면에 안내가 뜨고, 수업 자료와 교실 태블릿이 잠겨요.', 'Paused · the principal and teachers see a notice; lesson materials and classroom tablets are locked.') : L('켜짐 · 반에서 수업 자료와 교실 태블릿을 쓸 수 있어요.', 'On · classes can use lesson materials and classroom tablets.')}</span></div>
          <button class="btn ${off ? 'primary' : ''}" id="licT">${off ? L('이용권 다시 켜기', 'Switch the licence back on') : L('이용권 잠시 멈추기', 'Pause the licence')}</button></div>
        ${checksHtml(sch, act, true).replace(/<a class="dim"[^>]*href="#\/admin[^"]*"[^>]*>[^<]*<\/a>/, '')}
        <div class="panel scroll"><h2>${L('교실 태블릿 · 최근', 'Classroom tablet · latest')}</h2><table class="utab">${plays.map(a => `<tr><td>${uAgo(API.daysAgo(a.d))} ${a.t}${justNow(a)}</td><td>${esc(kidName(a.who))}</td><td>${a.kind === 'login' ? L('그림 비밀번호로 들어옴', 'Logged in with picture password') : `<span class="chip ${UCHIP[a.prog]}">${UPROG[a.prog].replace('GB Magic ', '')}</span>`}</td></tr>`).join('') || `<tr><td class="dim">${L('기록 없음', 'No records')}</td></tr>`}</table></div>
        <div class="grid2">
          <div class="panel"><h2>${L('반', 'Classes')}</h2><table>${sch.classes.map(c => `<tr><td>${esc(c.name)}</td><td>${esc(dv(c.teacher))}</td><td><code>${c.code}</code></td></tr>`).join('')}</table></div>
          <div class="panel"><h2>${L('선생님', 'Teachers')}</h2><table>${sch.teachers.map(t => `<tr><td>${esc(t.name)}</td><td>${esc(t.contact)}</td><td>${dv(t.status)}</td></tr>`).join('')}</table></div>
        </div>
        <div class="panel scroll"><h2>${L('원생 진도 (해바라기반)', 'Children\'s progress (해바라기반)')}</h2><table><tr><th>${L('이름', 'Name')}</th>${P.map(p => `<th>${p.name}</th>`).join('')}<th>${L('마지막 접속', 'Last played')}</th></tr>
        ${sch.students.map(k => `<tr><td><img class="mini-face" src="${face(k.face)}" alt="">${k.name}</td>${P.map(p => progCell(k, p)).join('')}<td>${agoTxt(actLast(act, k.id))}</td></tr>`).join('')}</table></div>
        <div class="panel"><h2>${L('청구서', 'Invoices')}</h2><table>${sch.invoices.map(v => `<tr><td>${v.no}</td><td>${esc(dv(v.item))}</td><td class="num">${won(v.amount)}</td><td>${dv(v.status)}</td><td>${dv(v.tax)}</td></tr>`).join('')}</table>
        <div class="form-row" style="margin-top:10px"><button class="btn" data-x>${L('견적서 만들기', 'Make a quote')}</button><button class="btn" data-x>${L('입금 확인 → 이용권 켜기', 'Payment received → switch licence on')}</button><button class="btn" data-x>${L('세금계산서 (홈택스)', 'Tax invoice (Hometax)')}</button></div></div>`;
      }
    } else if (tab === 'families') {
      body = `<h1>${L('가정 회원', 'Families')}</h1><p class="sub">${L('개인으로 구독한 부모님들이에요. 이름을 누르면 상세 정보가 열려요 (열람 기록 남음).', 'Parents who subscribe at home. Click a name for details (the access is logged).')}</p>
      <div class="form-row"><input placeholder="${L('이름, 이메일로 찾기', 'Search by name or email')}" aria-label="${L('찾기', 'Search')}" style="max-width:320px"></div>
      <div class="panel scroll"><table><tr><th>${L('부모님', 'Parent')}</th><th>${L('로그인', 'Login')}</th><th class="num">${L('아이', 'Children')}</th><th>${L('구독', 'Subscriptions')}</th><th>${L('기관 연결', 'School link')}</th><th>${L('가입 동의', 'Consent')}</th></tr>
      ${o.families.map(f => `<tr><td><a href="#/staff/family/${f.id}">${f.name}</a><br><span class="dim" style="font-size:12px">${f.email}</span></td><td>${f.login}</td><td class="num">${f.children.length}</td><td>${famSubs(f)}</td><td>${f.schoolLink ? esc(f.schoolLink) : '<span class="dim">-</span>'}</td><td>${f.consent.date}</td></tr>`).join('')}</table></div>`;
    } else if (tab === 'family') {
      const f = o.families.find(x => x.id === arg), key = 'family:' + arg;
      if (!shown.has(key)) { askWhy(L(`${f.name} 님 가정 상세 정보 (아이 정보 포함)`, `${f.name} family details (including children)`), () => { shown.add(key); staff('family', arg); }); return; }
      body = `<a href="#/staff/families" class="dim">← ${L('가정 회원', 'Families')}</a><h1>${f.name}</h1><p class="sub">${f.email} · ${f.login} · ${L('동의', 'consent')} ${f.consent.date} · ${L('마케팅 수신', 'marketing')} ${f.consent.marketing ? L('예', 'yes') : L('아니요', 'no')}</p>
      <div class="grid2">
        <div class="panel"><h2>${L('아이', 'Children')}</h2><table>${f.children.map(c => `<tr><td><img class="mini-face" src="${face(c.face)}" alt="">${esc(c.name)}</td><td>${L('레벨', 'Level')} ${c.level}</td><td>${c.fromSchool ? L('기관에서 연결', 'Linked from school') : ''}</td></tr>`).join('')}</table></div>
        <div class="panel"><h2>${L('구독', 'Subscriptions')}</h2><table>${[...P, prod('gpfis')].filter(p => f.subs[p.id]).map(p => `<tr><td><span class="chip ${p.id}">${p.name}</span></td><td>${f.subs[p.id].status === 'active' ? L('구독 중', 'Active') : L('해지 예약', 'Cancelled')}</td><td>${esc(dv(f.subs[p.id].method))}</td><td>${f.subs[p.id].next}</td></tr>`).join('') || `<tr><td class="dim">${L('구독 없음', 'No subscriptions')}</td></tr>`}</table></div>
      </div>
      <div class="panel"><h2>${L('이용 기록', 'Usage')}</h2><p class="sub" style="margin:0 0 10px">${L('아이별 달력, 프로그램별 시간, 많이 연 자료가 있어요.', 'Each child\'s calendar, time per programme and most-opened materials.')}</p><a class="btn primary" href="#/staff/usage/fam-${f.id}">${L('이 가정 이용 기록 자세히 보기 →', 'See this family\'s usage in detail →')}</a></div>
      <div class="panel scroll"><h2>${L('결제', 'Payments')}</h2><table>${f.receipts.map(r => `<tr><td>${r.date}</td><td>${esc(dv(r.item))}</td><td>${esc(dv(r.method))}</td><td class="num">${won(r.amount)}</td><td><button class="btn" data-x>${L('환불', 'Refund')}</button></td></tr>`).join('') || `<tr><td class="dim">${L('결제 없음', 'No payments')}</td></tr>`}</table></div>
      <div class="form-row"><button class="btn" data-x>${L('구독 직접 켜기 (오류 시)', 'Switch a subscription on by hand (if something broke)')}</button><button class="btn" data-x>${L('쿠폰 보내기', 'Send a coupon')}</button><button class="btn" data-x>${L('탈퇴 처리 (데이터 삭제)', 'Close account (delete data)')}</button></div>
      <p class="note">${L('카드 번호는 GP도 볼 수 없어요 (결제 회사에만 있어요). 아이의 음성·그림은 기기에만 있어서 여기에 없어요.', 'GP cannot see card numbers either (only the payment company has them). Children\'s voices and drawings stay on the device, so they are not here.')}</p>`;
    } else if (tab === 'payments') {
      body = `<h1>${L('결제', 'Payments')}</h1><p class="sub">${L('개인 결제는 결제 회사에서 자동으로 들어와요. 기관은 계좌이체 입금을 확인해요.', 'Home payments arrive automatically from the payment company. School bank transfers are checked by hand.')}</p>
      <div class="panel scroll"><table><tr><th>${L('날짜', 'Date')}</th><th>${L('부모님', 'Parent')}</th><th>${L('내용', 'Item')}</th><th>${L('결제 수단', 'Method')}</th><th class="num">${L('금액', 'Amount')}</th></tr>
      ${allReceipts.sort((a, b) => b.date.localeCompare(a.date)).map(r => `<tr><td>${r.date}</td><td>${r.fam}</td><td>${esc(dv(r.item))}</td><td>${esc(dv(r.method))}</td><td class="num">${won(r.amount)}</td></tr>`).join('')}</table></div>
      <p class="note">${L('실제로는 결제 회사(토스페이먼츠·포트원) 관리자 화면에도 같은 내역이 있어요. 환불은 거기서 하거나 여기서 버튼으로 요청해요.', 'The payment company\'s own admin screen (Toss Payments or PortOne) shows the same list. Refunds are made there, or requested from here.')}</p>`;
    } else if (tab === 'log') {
      body = `<h1>${L('열람 기록', 'Access log')}</h1><p class="sub">${L('GP 운영자가 기관·가정 상세 정보를 열 때마다 남아요. 지울 수 없어요.', 'Written every time GP staff open a school\'s or family\'s details. It cannot be deleted.')}</p>
      <div class="panel scroll"><table><tr><th>${L('언제', 'When')}</th><th>${L('누가', 'Who')}</th><th>${L('무엇을', 'What')}</th><th>${L('왜', 'Why')}</th></tr>
      ${o.log.map(l => `<tr><td>${l.at}</td><td>${dv(l.who)}</td><td>${esc(dv(l.what))}</td><td>${esc(dv(l.why))}</td></tr>`).join('')}</table></div>`;
    } else if (tab === 'consults') {
      let { items, counselors } = await API.allInquiries();
      if (br) items = items.filter(q => mine(q.sido + ' ' + q.gu));
      const covered = new Set(counselors.flatMap(c => c.areas));
      const opt = q => `<select data-assign-q="${q.id}" aria-label="${q.id}"><option value="">${L('본사 (미배정)', 'GP head office (none)')}</option>${counselors.map(c => `<option value="${c.id}" ${q.counselor === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select>`;
      body = `<h1>${L('GP INSIGHT 문의', 'GP INSIGHT inquiries')}</h1><p class="sub">${L('모든 지역의 상담 문의예요. 담당 선생님이 없는 지역은 본사가 답하거나 선생님을 배정해요.', 'Inquiries from every area. Where no counsellor covers an area, GP head office answers or assigns one.')}</p>
      <div class="grid3">
        <div class="panel stat"><b>${items.filter(q => q.status === 'new').length}</b><span>${L('답변 기다리는 문의', 'Waiting for an answer')}</span></div>
        <div class="panel stat"><b>${items.filter(q => !q.counselor).length}</b><span>${L('담당 선생님 없음', 'No counsellor yet')}</span></div>
        <div class="panel stat"><b>${counselors.length}</b><span>${L('상담 선생님', 'Counsellors')}</span></div>
      </div>
      <div class="panel scroll"><h2>${L('문의 목록', 'Inquiries')}</h2><table><tr><th>${L('번호', 'No.')}</th><th>${L('날짜', 'Date')}</th><th>${L('지역', 'Area')}</th><th>${L('보호자', 'Parent')}</th><th>${L('상태', 'Status')}</th><th>${L('담당', 'Counsellor')}</th></tr>
      ${items.map(q => { const cn = q.counselor ? (counselors.find(c => c.id === q.counselor) || {}).name : L('GP 본사', 'GP head office');
        return `<tr class="iq-top ${q.counselor ? '' : 'row-alert'}"><td>${q.id}</td><td>${q.at}</td><td>${areaText(q)}</td><td>${esc(q.name)}</td><td>${statusBadge(q)}</td><td>${opt(q)}</td></tr>
        <tr class="iq-msg"><td></td><td colspan="5"><div class="iq-q"><span class="dim">${L('문의', 'Question')} · ${ageText(q.child)}${q.products && q.products.length ? ' · ' + q.products.map(id => prod(id) ? prod(id).name : id).join(', ') : ''}</span><p>${esc(q.text)}</p></div>
          ${q.status === 'answered' ? `<div class="iq-reply"><b>${esc(cn)}</b> <span class="dim">${q.replyAt}</span><p>${esc(q.reply)}</p></div>` : ''}</td></tr>`; }).join('')}</table></div>
      <div class="panel"><h2>${L('서울 담당 지역', 'Seoul coverage')}</h2>${seoulMap(gu => covered.has('서울특별시 ' + gu) ? 'on' : '', null)}
        <p class="note" style="margin-top:10px">${L('색칠된 구는 담당 선생님이 있어요. 선생님은 GP가 모집해서 지역을 맡겨요.', 'Coloured districts have a counsellor. GP recruits counsellors and gives each one areas.')}</p></div>
      <div class="panel"><h2>${L('상담 선생님', 'Counsellors')} <button class="btn" data-x>${L('선생님 추가', 'Add a counsellor')}</button></h2><table>${counselors.map(c => `<tr><td>${c.name}</td><td>${c.areas.map(a => a.replace('서울특별시 ', '서울 ')).join(', ')}</td></tr>`).join('')}</table></div>`;
    } else if (tab.startsWith('gpf')) {
      const sub = tab.slice(4);   // '', classes, inbox, families, teachers, chats, money
      const item = MENU[1][1].find(([k]) => k === tab) || MENU[1][1][0];
      body = `<h1>GP FRIENDS <span class="dim" style="font-size:16px;font-weight:400">· ${item[1]}</span></h1>
      ${gpfFrame('admin', '/admin' + (sub ? '/' + sub : ''), br ? `&branch=${br.id}&area=${encodeURIComponent(br.areas.join(','))}&approve=${br.can.approve ? 1 : 0}` : '', 900)}`;
    } else if (tab === 'usage') {
      if (arg && arg.startsWith('fam-')) {   // one family's per-child record: ask why first, like other screens with children's information
        const key = 'usage-' + arg, f = o.families.find(x => x.id === arg.slice(4));
        if (f && !shown.has(key) && !shown.has('family:' + f.id)) { askWhy(L(`${f.name} 님 가정 이용 기록 (아이별)`, `${f.name} family usage (per child)`), () => { shown.add(key); staff('usage', arg); }); return; }
      }
      body = usagePage(o, arg);
    } else if (tab === 'branches') {
      body = branchesPage(o);
    } else if (tab === 'alimtalk') {
      body = alimtalkPage(o);
    } else if (tab === 'data') {
      const db = API.raw();
      const rows = [
        ['families', L('가정', 'families'), Object.keys(db.families).length, L('부모님 계정, 아이, 구독, 결제 내역, 쿠폰, 동의', 'Parent accounts, children, subscriptions, payments, coupons, consent')],
        ['children', L('아이', 'children'), Object.values(db.families).reduce((a, f) => a + f.children.length, 0) + db.school.students.length, L('가정 아이 + 기관 원생 (별명, 얼굴 그림, 레벨, 진도)', 'Home children + school children (nickname, face picture, level, progress)')],
        ['schools', L('기관', 'schools'), 1 + db.otherSchools.length, L('이용권, 반, 선생님, 시간표, 청구서', 'Licence, classes, teachers, timetable, invoices')],
        ['teachers', L('선생님', 'teachers'), db.school.teachers.length, L('이름, 연락처, 맡은 반', 'Name, contact, class')],
        ['inquiries', L('상담 문의', 'inquiries'), db.inquiries.length, L('지역, 보호자 이름·연락처, 문의 내용, 답변, 담당 선생님', 'Area, parent name and contact, question, answer, counsellor')],
        ['counselors', L('상담 선생님', 'counsellors'), db.counselors.length, L('이름, 맡은 지역', 'Name, areas')],
        ['accessLog', L('열람 기록', 'access log'), db.accessLog.length, L('GP 운영자 열람 기록', 'GP staff access log')]
      ];
      body = `<h1>${L('데이터 보기', 'Data')}</h1><p class="sub">${L('샘플의 "데이터베이스"예요. 지금은 이 브라우저 안(localStorage, 이름 gpdemo.db)에만 있어요.', 'The sample\'s "database". For now it lives only inside this browser (localStorage, named gpdemo.db).')}</p>
      <div class="panel scroll"><table><tr><th>${L('표', 'Table')}</th><th class="num">${L('개수', 'Rows')}</th><th>${L('들어 있는 것', 'What is in it')}</th></tr>${rows.map(r => `<tr><td>${r[0]} <span class="dim">(${r[1]})</span></td><td class="num">${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</table></div>
      <div class="panel"><h2>${L('원본 데이터 (JSON)', 'Raw data (JSON)')} <button class="btn" id="copyDb">${L('복사', 'Copy')}</button></h2><pre style="max-height:420px;overflow:auto;font:12px/1.5 Consolas,'Noto Sans KR',monospace;background:var(--bg);border-radius:10px;padding:12px;margin:0">${esc(JSON.stringify(db, null, 2))}</pre></div>
      <p class="note">${L('실제 버전에서는 이 표들이 Supabase(서울) 데이터베이스에 있고, Supabase 관리 화면에서도 볼 수 있어요. 처음 데이터는 platform/sample/backend.js의 seed()에 적혀 있어요.', 'In the real version these tables live in a Supabase database (Seoul), also visible in Supabase\'s admin screen. The starting data is written in seed() in platform/sample/backend.js.')}</p>`;
    }
    $app.innerHTML = topbar(authNav()) + `<div class="wrap shell">${side}<main class="main">${body}</main></div>`;
    bindCommon();
    $app.querySelectorAll('[data-x]').forEach(b => b.onclick = notYet);
    $app.querySelectorAll('[data-assign-q]').forEach(sel => sel.onchange = async () => { await API.assignInquiry(sel.dataset.assignQ, sel.value); toast(L('담당을 바꿨어요', 'Counsellor changed')); staff('consults'); });
    if (tab === 'alimtalk') bindAlimtalk(o);
    if (tab === 'branches') bindBranches();
    const licT = document.getElementById('licT');
    if (licT) licT.onclick = async () => { const off = (await API.school()).licence.state === 'paused'; await API.setLicenceState(off ? 'on' : 'paused'); toast(off ? L('이용권을 다시 켰어요 · 기관 화면에 바로 보여요', 'Licence back on · the school sees it straight away') : L('이용권을 멈췄어요 · 기관 화면에 안내가 떠요', 'Licence paused · the school sees a notice')); staff(tab, arg); };
    // clicking the menu item you are already on starts that GP FRIENDS screen again (e.g. back to the chat list)
    $app.querySelectorAll('.adm-side a').forEach(a => a.addEventListener('click', e => { if (a.getAttribute('href') === location.hash) { e.preventDefault(); render(true); } }));
    // the menu scrolls on its own and keeps its place when a page opens, so the item you clicked stays in view
    const sd = $app.querySelector('.adm-side');
    if (sd) { sd.scrollTop = admSideTop; const on = sd.querySelector('a.on'); if (on && (on.offsetTop < sd.scrollTop || on.offsetTop + on.offsetHeight > sd.scrollTop + sd.clientHeight)) sd.scrollTop = on.offsetTop - sd.clientHeight / 2; sd.addEventListener('scroll', () => { admSideTop = sd.scrollTop; }); }
    const cp = document.getElementById('copyDb');
    if (cp) cp.onclick = () => navigator.clipboard?.writeText(JSON.stringify(API.raw(), null, 2)).then(() => toast(L('복사했어요', 'Copied')), () => toast(L('복사할 수 없어요', 'Could not copy')));
  }

  /* ---------- GPEIS 소개 (text from GP_English_Listening_and_Integrated_Learning_20261105.pdf) ---------- */
  function about() {
    const PLOGO = { 'p-pbl': 'start-pbl.png', 'p-lgr': 'lets-go-readers.png', 'p-fm': 'fresh-math.png', 'p-gb': 'gb-magic-library.webp', 'p-ml': 'math-lab.png', 'p-le': 'logic-essay.png' };
    const prog = (cls, name, line, extra) => `<article class="program ${cls}"><h3><img class="prog-logo" src="assets/logos/${PLOGO[cls]}" alt="${name}"></h3><p class="lead">${line}</p>${extra || ''}</article>`;
    const steps = items => `<ol class="flow">${items.map(([en, ko]) => `<li><b>${en}</b><span>${ko}</span></li>`).join('')}</ol>`;
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap about">
      <section class="hero vibe-hero about-hero kb" id="kb" data-k="0">
        <h1 class="kb-h">
          <span class="kb-line on">${L('배움의 <mark>품격</mark>을 설계하다.', 'Designing the<br><mark>quality</mark> of learning.')}</span>
          <span class="kb-line">${L('듣는 양보다 중요한 것은<br><mark>이해의 깊이</mark>입니다.', 'Depth of <mark>understanding</mark><br>matters more than hours of listening.')}</span>
          <span class="kb-line">${L('배움의 깊이는 <mark>질문</mark>에서,<br>성장은 <mark>표현</mark>에서 시작됩니다.', 'Deep learning starts with <mark>questions</mark>;<br>growth starts with <mark>expression</mark>.')}</span>
        </h1>
        <div class="kb-side">
          <p class="kb-sub">
            <span class="kb-line on">${L('GP는 아이 스스로 배우고 연결하며 세상을 이해하도록 돕습니다.', 'GP helps children learn, connect and understand the world for themselves.')}</span>
            <span class="kb-line">${L('같은 영어를 반복해서 듣는 것에서 벗어나, 새로운 내용을 이해하며 듣기의 세계를 넓혀 갑니다.', 'Instead of hearing the same English again and again, children widen their listening by understanding new things.')}</span>
            <span class="kb-line">${L('듣고 이해한 내용이 생각과 말하기로 연결되어야 합니다.', 'What children hear and understand should lead to thinking and speaking.')}</span>
          </p>
          <p class="tagline">Listen More, Understand More, Speak Naturally.</p>
          <div class="kb-dots">${[0, 1, 2].map(k => `<button data-kb="${k}" class="${k ? '' : 'on'}" aria-label="${k + 1} / 3"></button>`).join('')}</div>
        </div>
      </section>
      ${reel()}
      ${divider()}
      <section class="say">
        <p>${L('GP 영어교육의 차별성은 단순히 영어를 많이 들려주는 데 있지 않습니다. 아이가 <mark class="hl-y">이미 이해한 내용</mark>을 바탕으로 <mark class="hl-b">새로운 지식과 표현</mark>을 확장해 가는 개념 기반 탐구학습 교육에 있습니다.',
          'What makes GP different is not simply giving children a lot of English to hear. It is concept-based inquiry learning that builds on <mark class="hl-y">what a child already understands</mark> and grows into <mark class="hl-b">new knowledge and expressions</mark>.')}</p>
      </section>

      <section class="stress">
        <h2>${L('GP가 중요하게 생각하는 것', 'What GP holds to')}</h2>
        <ol class="big-list">
          <li>${L('같은 문장만 반복해서 듣는다고 충분한 듣기량이 형성되는 것은 아닙니다.', 'Hearing the same sentence over and over is not enough listening.')}</li>
          <li>${L('이해할 수 있는 영어를 다양한 상황과 맥락에서 경험해야 합니다.', 'Children need English they can understand, met in many situations and contexts.')}</li>
          <li>${L('익숙한 어휘와 표현을 바탕으로 새로운 문장과 지식을 접해야 합니다.', 'New sentences and knowledge should build on words and expressions they already know.')}</li>
          <li>${L('듣고 이해한 내용이 생각과 말하기로 연결되어야 합니다.', 'What they hear and understand should lead to thinking and speaking.')}</li>
        </ol>
        <p class="dim">${L('즉, GP는 반복 재생 중심이 아니라 이해의 확장과 언어 경험의 누적을 통한 영어 습득을 지향합니다.', 'In short, GP aims for English learned by widening understanding and building up language experience, not by replaying.')}</p>
      </section>

      <section>
        <h2>${L('핵심 차별점 3가지', 'Three things that set GP apart')}</h2>
        <div class="three">
          <div class="c-y"><b>01</b><h3>${L('반복 재생이 아닌 듣기 경험의 확장', 'Wider listening, not replaying')}</h3><p>${L('같은 문장을 반복하는 데 그치지 않고 다양한 이야기와 상황 속에서 새로운 언어를 경험합니다.', 'Children meet new language in many stories and situations instead of repeating the same sentence.')}</p></div>
          <div class="c-p"><b>02</b><h3>${L('주제 중심의 통합적 이해', 'Theme-based, connected understanding')}</h3><p>${L('Theme PBL을 통해 영어와 수학, 과학, 자연, 문화 등을 연결하여 이해의 폭을 넓힙니다.', 'Theme PBL links English with maths, science, nature and culture to widen understanding.')}</p></div>
          <div class="c-b"><b>03</b><h3>${L('이해에서 표현으로 이어지는 성장', 'From understanding to expression')}</h3><p>${L('듣고 이해한 내용을 질문, 대화, 발표와 글쓰기로 발전시킵니다.', 'What they hear and understand grows into questions, conversation, presentations and writing.')}</p></div>
        </div>
      </section>

      ${divider()}
      <section class="bdw">
        <span class="eyebrow">${L('창의융합교육', 'Creative, connected learning')}</span>
        <h2>${L('책에서 시작해 <mark class="hl-y">그림</mark>으로 표현하고, <mark class="hl-b">글</mark>로 완성하는 창의융합교육', 'Starting from a book, expressed in <mark class="hl-y">pictures</mark>, completed in <mark class="hl-b">writing</mark>')}</h2>
        <p class="lead">${L('책은 상상의 문을 열고, 색채는 생각을 확장하며, 그림은 아이의 내면을 표현하는 언어가 됩니다.<br class="br-wide"> 그림으로 생각하고, 말로 나누며, 글로 완성하는 과정에서 창의력과 문해력, 자기표현의 힘을 키웁니다.',
          'A book opens the door to imagination, colour widens thinking, and drawing becomes the language of a child’s inner world. Thinking in pictures, sharing in words and finishing in writing builds creativity, literacy and the confidence to express oneself.')}</p>
        <ol class="bdw-steps">
          <li><b>${L('책', 'Book')}</b><span>${L('책으로 상상하고', 'Imagine with a book')}</span></li>
          <li><b>${L('그림', 'Picture')}</b><span>${L('그림으로 표현하며', 'Express it in a picture')}</span></li>
          <li><b>${L('글', 'Writing')}</b><span>${L('글로 생각을 완성하다', 'Complete the thought in writing')}</span></li>
        </ol>
        <p class="bdw-slogan">${L('책으로 상상하고, 그림으로 표현하며, 글로 생각을 완성하다.', 'Imagine with a book, express with a picture, complete the thought in writing.')}</p>
      </section>

      <section>
        <h2>READ · THINK · DISCOVER</h2>
        <p class="lead">${L('배움은 연결될 때 깊어집니다. 읽기에서 사고로, 수학 개념에서 문제 해결로, 자연 관찰에서 발견과 표현으로 이어지는 통합 학습.', 'Learning deepens when it connects: from reading to thinking, from maths ideas to problem solving, from looking at nature to discovering and expressing.')}</p>
        <div class="three rtd">
          <div><h3 class="t-y">READ</h3><p>${L('읽고 이해하기. 책과 이야기를 통해 어휘력과 문해력을 기릅니다.', 'Read and understand: build vocabulary and literacy through books and stories.')}</p></div>
          <div><h3 class="t-p">THINK</h3><p>${L('생각하고 탐구하기. 질문하고 비교하고 연결하며 개념과 사고를 확장합니다.', 'Think and explore: question, compare and connect to grow ideas and thinking.')}</p></div>
          <div><h3 class="t-b">DISCOVER</h3><p>${L('발견하고 표현하기. 배운 것을 놀이·대화·글쓰기와 프로젝트로 표현합니다.', 'Discover and express: show what they learned through play, talk, writing and projects.')}</p></div>
        </div>
      </section>


      <section class="closing">
        <h2>${L('배움의 깊이는 질문에서,<br>성장은 <mark class="hl-g">표현</mark>에서 시작됩니다.', 'Deep learning starts with questions;<br>growth starts with <mark class="hl-g">expression</mark>.')}</h2>
        <p>${L('GP는 아이 스스로 배우고 연결하며 세상을 이해하도록 돕습니다.', 'GP helps children learn, connect and understand the world for themselves.')}</p>
        <div class="form-row" style="justify-content:center"><a class="btn primary big" href="#/">${L('프로그램 보기', 'See the programmes')}</a><a class="btn big" href="#/consult">${L('GP INSIGHT 상담', 'Ask GP INSIGHT')}</a></div>
      </section>
      <p class="note">${L('샘플: 문구는 GP 영어교육·통합교육 자료(2026-11-05)에서 가져왔어요. Start PBL = GP THEME PBL SERIES, Math Lab = GP English Math로 보고 옮겼으니 확인이 필요해요.', 'Sample: the text comes from the GP English and integrated learning document (5 Nov 2026). Start PBL is taken as the GP THEME PBL SERIES and Math Lab as GP English Math; please confirm.')}</p>
    </main>${foot()}`;
    bindCommon(); startReel(); startKeyBanner();
  }

  /* ---------- Books: big coloured titles or covers; each book has a look-inside strip (cover + worksheet previews) ---------- */
  const BOOK_COLORS = ['var(--c-pbl)', 'var(--c-lgr)', 'var(--c-gb)', 'var(--c-ml)', 'var(--c-fm)', 'var(--c-le)'];
  const SER = window.SERIES || {};
  const bookState = { series: 'all', view: 'list' };
  try { bookState.view = localStorage.getItem('gpdemo.bookView') || 'list'; } catch (e) {}
  const bookMeta = b => `${SER[b.series].name} · ${b.level === 'K' ? 'K' : 'Level ' + b.level} · ${b.no}`;
  const bookColor = b => BOOK_COLORS[(window.BOOKS || []).indexOf(b) % BOOK_COLORS.length];
  // A heading wherever the series or level changes (books are sorted by series, level, number)
  const bookHead = (list, i, tag) => {
    const b = list[i], p = list[i - 1];
    if (p && p.series === b.series && p.level === b.level) return '';
    return `<${tag} class="blevel"><b>${SER[b.series].name}</b> ${b.level === 'K' ? 'K' : 'Level ' + b.level}</${tag}>`;
  };
  /* Programme information (was on 소개): one entry per programme, used by the Books page */
  const PLOGOS = { 'k-pbl': 'start-pbl.png', 'k-lgr': 'lets-go-readers.png', 'k-fm': 'fresh-math.png', 'p-pbl': 'start-pbl.png', 'p-lgr': 'lets-go-readers.png', 'p-fm': 'fresh-math.png', 'p-gb': 'gb-magic-library.webp', 'p-ml': 'math-lab.png', 'p-le': 'logic-essay.png' };
  const progList = () => {
    const out = []; let group = '';
    const KNAME = { 'p-pbl': { label: 'EES / ELS', name: 'EES / ELS', line: L('GP English Emotion School · GP English Logic School 교재', 'GP English Emotion School and GP English Logic School books') },
      'p-lgr': { label: 'Readers Series', name: 'Readers Series', line: L('Active Literacy, Active Readers, Phonics Writing 교재', 'Active Literacy, Active Readers and Phonics Writing books') },
      'p-fm': { label: 'Literacy and Math', name: 'Literacy and Math', line: L('Literacy and Math 교재', 'Literacy and Math books') } };
    const steps = items => `<ol class="flow">${items.map(([en, ko]) => `<li><b>${en}</b><span>${ko}</span></li>`).join('')}</ol>`;
    const prog = (cls, name, line, extra) => out.push({ cls, name, line, extra: extra || '', group });
    group = 'GPFIS'; out.push({ cls: 'p-eps', name: 'EPS / ECS', label: 'EPS / ECS', group, line: L('EPS · ECS 교재, 24개월 과정', 'EPS and ECS books, a 24-number course'), extra: '' });   // 20 Nov 2026
    group = 'GPFIS'; prog('p-pbl', 'Start PBL', L('<b>Speech</b> · 주제를 탐구하고 프로젝트 결과를 영어로 발표해요.', '<b>Speech</b> · Children explore a theme and present their project in English.'),   // 23 Nov 2026: speaking first (boss)
          `<p>${L('하나의 주제, 다양한 이야기, 확장되는 영어 사고력!', 'One theme, many stories, growing thinking in English!')}</p>` + steps([['Listen', L('다양한 맥락에서 영어를 듣고', 'hear English in many contexts')], ['Understand', L('내용을 이해하고 지식을 넓히며', 'understand and widen knowledge')], ['Explore', L('질문하고 탐구하고', 'ask and explore')], ['Speak', L('자신의 생각을 영어로 표현합니다', 'say their own ideas in English')]]));
    group = 'GPFIS'; prog('p-lgr', "Let’s Go Readers", L('<b>Speaking</b> · 읽기를 통해 문장을 이해하고, 문법을 적용하여 바르게 말해요.', '<b>Speaking</b> · Children understand sentences through reading and say them correctly, using the grammar.'), `<p>${L('Reading Phonics가 함께 들어 있는 읽기 프로그램이에요.', 'A reading programme that includes Reading Phonics.')}</p>`);
    group = 'GPFIS'; prog('p-fm', 'Fresh Math', L('<b>Discussion</b> · 수학적 근거를 들어 설명하고 토론해요.', '<b>Discussion</b> · Children explain with mathematical reasons and discuss.'),
          steps([['Count', L('세어 보기', 'count')], ['Compare', L('크기·길이 비교하기', 'compare size and length')], ['Sort', L('모양과 특징에 따라 분류하기', 'sort by shape and feature')], ['Find patterns', L('자연 속 규칙 찾기', 'find patterns in nature')], ['Measure & build', L('재고 구성하며 만들기', 'measure and build')]]));
    out.filter(p => p.group === 'GPFIS' && p.cls !== 'p-eps').forEach(p => out.push({ ...p, cls: 'k' + p.cls.slice(1), group: 'Kindergarten', as: p.cls, ...KNAME[p.cls], extra: `<p class="k-only">${PARTNER()}</p><p>${L('유치부 협력 기관에서 쓰는 GP 교재예요. 레벨과 번호에 따라 볼 수 있어요.', 'The GP books used at partner kindergartens, by level and number.')}</p>` }));
    group = 'GPGB'; prog('p-gb', 'GB Magic Library', L('<b>Debate</b> · 책에서 시작하는 읽기·탐구·영어 글쓰기', '<b>Debate</b> · Reading, exploring and English writing, starting from books'),
          `<p>${L('다양한 그림책과 동화를 읽고 이야기의 의미와 관점을 살펴보며 자신의 생각을 말과 글로 표현합니다.', 'Children read picture books and stories, look at their meaning and points of view, and put their own thoughts into speech and writing.')}</p>` +
          steps([['Read', L('내용 파악', 'understand the story')], ['Question', L('인물·사건·주제에 대해 질문 만들기', 'ask about characters, events and themes')], ['Discuss', L('근거를 들어 생각 나누기', 'share ideas with reasons')], ['Write', L('자신의 관점과 생각을 영어로 표현하기', 'write their view in English')]]) +
          `<p class="ib">${L('GB는 IB 인증 과정이나 공식 IB 프로그램이 아니라, 탐구·성찰·비판적 사고의 교육 방향을 참고해 자체 개발하는 독서 기반 프로그램입니다.', 'GB is not an IB-certified course or an official IB programme. It is a reading-based programme GP develops itself, drawing on the ideas of inquiry, reflection and critical thinking.')}</p>`);
    group = 'GPPIS'; prog('p-ml', 'Math Lab', L('영어로 배우는 수학 개념과 사고력', 'Maths ideas and thinking, learned in English'),
          `<p>${L('수와 연산 · 도형과 공간 · 측정 · 규칙과 관계 · 문제 해결과 추론', 'Number and operations · shapes and space · measurement · patterns and relationships · problem solving and reasoning')}</p>` + steps([[L('개념 이해', 'Understand'), ''], [L('전략 탐색', 'Explore strategies'), ''], [L('문제 해결', 'Solve'), ''], [L('수학적 표현', 'Explain'), '']]) + ``);
    /* Logic Essay: from the boss's "GP LOGIC & ESSAY" 12-theme plan (11 Nov 2026); sample wording, please confirm */
    group = 'GPPIS'; prog('p-le', 'Logic Essay', L('생각하는 힘이 논리가 되고, 논리가 글이 됩니다.', 'The power to think becomes logic, and logic becomes writing.'),
          `<p>${L('논리적 사고 · 근거 제시 · 비판적 사고 · 주장과 설득 · 에세이 구성을 12개 주제로 배웁니다.', 'Logical thinking · reasons and evidence · critical thinking · argument and persuasion · essay structure, across 12 themes.')}</p>` +
          steps([['Think', L('생각을 정리하고 표현하기', 'organise and express ideas')], ['Reason', L('논리적으로 분석하고 근거 제시하기', 'analyse logically and give evidence')], ['Argue', L('주장하고 설득하기', 'make a claim and persuade')], ['Write', L('서론·본론·결론을 갖춘 에세이 완성하기', 'finish an essay with an introduction, body and conclusion')]]) +
          `<p>${L('Level 1 · Think & Express → Level 2 · Logic & Reasoning → Level 3 · Argument & Essay', 'Level 1 · Think & Express → Level 2 · Logic & Reasoning → Level 3 · Argument & Essay')}</p>`);
    return out;
  };
  /* 책 page (rebuilt 11 Nov 2026 from the company book plan, see book-catalog.js): programme tabs, then level tabs, then that level's books.
     A cover opens its own page only when that book has finished worksheets (pictures in books.js); every other book is only shown. */
  const hasSheets = id => { const b = (window.BOOKS || []).find(x => x.id === id); return !!(b && (b.sheets || []).some(sh => sh.img)); };
  const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>';
  let bookTab = ''; const bookLevel = {};
  function books(focus, level) {
    const CAT = window.CATALOG || {}, P = progList();
    const cur = P.find(p => p.cls === focus) || P.find(p => p.cls === bookTab) || P[0]; bookTab = cur.cls;
    const levels = (CAT[cur.cls] || {}).levels || [];
    const lv = levels.find(x => x.key === String(level || '').toUpperCase()) || levels.find(x => x.key === bookLevel[cur.cls]) || levels[0];
    if (lv) bookLevel[cur.cls] = lv.key;
    const kTab = cur.group === 'Kindergarten', canOpen = id => !kTab && hasSheets(id);   // GP books are only shown; worksheets belong to the programmes
    const soon = '',   // no "준비 중" tags (boss, 19 Nov)
      bookName = { 'p-pbl': 'Speech Book', 'p-lgr': 'Speaking Book', 'p-fm': 'Discussion Book' }[cur.cls],   // user 24 Nov: not 'worksheet'
      open = kTab ? '' : `<span class="bp-open">${EYE}${bookName ? L(bookName + ' 보기', 'See the ' + bookName) : L('워크시트 보기', 'See worksheets')}</span>`;
    // pill = put the 워크시트 보기 tag on the cover itself (the 1 – 24 shelves, 23 Nov 2026: only number 1 opens so far)
    const cover = (b, cls = '', pill) => { const im = b.img ? `<img src="${b.img}" alt="">` : `<span class="bp-ph"><b>${b.ph || ''}</b></span>`;   // a place without a cover yet
      const inner = `<figure>${pill && canOpen(b.id) ? `<span class="bp-img">${im}${open}</span>` : im}${b.t ? `<figcaption>${b.t}</figcaption>` : ''}</figure>`;
      return canOpen(b.id) ? `<a class="bp-cover can ${cls}" href="#/books/${b.id}">${inner}</a>` : `<div class="bp-cover ${cls}">${inner}</div>`; };
    // Start PBL, Level A and B: four theme blocks, three numbers in each, a phonics pad with every number
    const themeView = v => `<div class="bp-themes">${v.themes.map((t, k) => `<section class="bp-theme" style="--c:${t.c};${t.t ? '--t:' + t.t : ''}">
        <div class="bp-side"><div><div class="n">PBL ${k + 1}</div><h3>${L(t.ko, t.en)}</h3><div class="job">${t.job}</div></div><div class="nos">Level ${v.key} · ${t.from} – ${t.to}</div></div>
        <div class="bp-groups">${t.groups.map(g => `<div class="bp-group ${g.books.length === 1 ? 'one' : ''}"><div class="bp-no"><b>${g.no}</b>${g.books.some(b => canOpen(b.id)) ? open : soon}</div>
          <div class="bp-covers">${g.books.map(b => cover(b, b.t === 'Big Book' ? 'big' : '')).join('')}${cover(g.phonics, 'ph')}</div></div>`).join('')}</div>
      </section>`).join('')}</div>`;
    // Start PBL, Level C: four subject columns, then the Speech Book and phonics strips
    const cycleView = v => `<div class="bp-cols">${v.cycle.map(c => `<section class="bp-col" style="--c:${c.c}"><header><div class="n">${c.skill.toUpperCase()}</div><h3>${L(c.ko, c.en)}</h3><p>${L(c.en, c.ko)}</p></header>
        <ul>${c.books.map(b => { const can = canOpen(b.id), inner = `<img src="${b.img}" alt=""><span><b>${b.t}</b>${can ? open : soon}</span>`; return `<li>${can ? `<a href="#/books/${b.id}">${inner}</a>` : `<div>${inner}</div>`}</li>`; }).join('')}</ul></section>`).join('')}</div>
      ${v.strips.map(st => `<section class="bp-strip"><div><div class="n">${st.tag}</div><h3>${L(st.title[0], st.title[1])}</h3><p>${L(st.text[0], st.text[1])}</p></div><div class="bp-strip-row ${st.wide ? 'wide' : ''}">${st.books.map(b => cover(b)).join('')}</div></section>`).join('')}`;
    // every other programme: shelves of covers
    const shelfView = v => `<div class="bp-shelves">${v.shelves.map(sh => `<section class="bp-shelf ${sh.books.some(b => /\/gb-[abc]\d-/.test(b.img)) ? 'land nocap' : sh.books.length > 2 && sh.books.every(b => /assets\/worksheets\//.test(b.img)) ? 'land' : ''}${sh.grid ? ' grid' : ''}${sh.six ? ' six' : ''}"><div class="bp-shelf-h"><h4>${sh.title}</h4>${sh.sub ? `<span>${sh.sub}</span>` : ''}${!sh.grid && sh.books.some(b => canOpen(b.id)) ? open : ''}</div>
        ${sh.curr ? `<ol class="bp-curr">${sh.curr.map((c, i) => `<li><b class="bp-curr-no">${i + 1}</b><div><strong>${c.t}</strong>${c.ko ? `<span class="bp-curr-ko">${c.ko}</span>` : ""}<small>${c.d}</small></div></li>`).join("")}</ol>`   // 24-month curriculum (24 Nov)
          : sh.groups ? `<div class="bp-mgroups">${sh.groups.map(g => `<div class="bp-mg${g.theme ? ' th' : ''}">${g.theme ? `<div class="bp-mg-head"><b class="bp-mg-no">${g.no}</b><span>${g.theme}</span></div>` : `<b class="bp-mg-no">${g.no}</b>`}<div class="bp-mg-row n${g.books.length}">${g.books.map(b => cover(b, b.land ? 'land' : '')).join('')}</div></div>`).join('')}</div>`   // books grouped by number (Active Literacy and Readers)
          : `<div class="bp-shelf-row">${sh.books.length ? sh.books.map(b => cover(b, '', sh.grid)).join('') : ''}</div>`}</section>`).join('')}</div>`;
    // GB Magic Library: one card per number with its two books, Reading Book and Reading Literacy (boss, 14 Nov: no story covers)
    const gbView = v => `<div class="bp-rows two">${v.rows.map(r => `<section class="bp-row"><div class="bp-row-h"><b>${r.no}</b><span>${v.name || 'Level ' + v.key} · ${r.no}</span></div>
        ${r.trio ? `<ul class="bp-trio">${r.trio.map(t => `<li><img src="${lang === 'en' ? t.img.en : t.img.ko}" alt=""><span><small>${t.lv}</small><b>${L(t.ko, t.en)}</b></span></li>`).join('')}</ul>`   // Level A: three stories a number (28 Dec)
          : `<div class="bp-row-books">${[['Reading Book', r.rb], ['Reading Literacy', r.wb]].map(([t, cv]) => `<figure class="bp-cover"><img src="${cv.img}" alt=""><figcaption>${t}</figcaption></figure>`).join('')}</div>`}</section>`).join('')}</div>`;
    const body = !lv ? `<p class="bk-none">${''}</p>` : `
        <div class="bp-bar"><div class="bp-pills">${levels.length < 2 ? '' : levels.map(x => `<button class="bp-pill ${x === lv ? 'on' : ''}" data-plevel="${x.key}">${x.name || 'Level ' + x.key}${x.age[0] ? `<small>${L(x.age[0], x.age[1])}</small>` : ''}</button>`).join('')}</div></div>
        ${lv.lead ? `<p class="bp-lead">${L(lv.lead[0], lv.lead[1])}</p>` : ''}
        ${lv.themes ? themeView(lv) : lv.cycle ? cycleView(lv) : lv.rows ? gbView(lv) : shelfView(lv)}`;
    const tabs = code => `<div class="ptabs-g"><span>${code === 'Kindergarten' ? KLOGO : code}</span>${P.filter(p => p.group === code).map(p => `<button class="ptab ${p.cls === cur.cls ? 'on' : ''}" data-ptab="${p.cls}" aria-label="${p.name}">${p.label ? `<b>${p.label}</b>` : `<img src="assets/logos/${PLOGOS[p.cls]}" alt="">`}</button>`).join('')}</div>`;
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap books byprog">
      <section class="books-head"><h1>${L('책', 'Books')}</h1>
        <p>${L('프로그램마다 어떤 책과 워크시트로 배우는지 볼 수 있어요.', 'See the books and worksheets each programme uses.')}</p></section>
      <nav class="ptabs" aria-label="${L('프로그램', 'Programmes')}">${tabs('Kindergarten')}${tabs('GPFIS')}${tabs('GPGB')}${tabs('GPPIS')}</nav>
      <article class="bprog ${cur.cls} ${cur.as || ''}" id="${cur.cls}">
        <div class="bprog-info"><h3>${cur.label ? `<span class="prog-name">${cur.label}</span>` : `<img class="prog-logo" src="assets/logos/${PLOGOS[cur.cls]}" alt="${cur.name}">`}</h3><div class="bprog-text"><p class="lead">${cur.line}</p>${cur.extra}</div></div>
        ${body}
      </article>
      <p class="note">${cur.group === 'Kindergarten' ? L('GP 협력 교육기관에서만 만날 수 있는 교재예요.', 'These books are only available at GP partner schools.') : L('표지를 누르면 책 소개와 워크시트를 볼 수 있어요. 흐릿한 표지는 설명회 자료에서 가져온 임시 그림이에요.', 'Click a cover to see the book and its worksheets. Soft covers are temporary pictures taken from the briefing slides.')}</p>
    </main>${foot()}`;
    bindCommon();
    const go = (p, l) => { const y = window.scrollY; history.replaceState(null, '', '#/books?p=' + p + (l ? '&l=' + l : '')); books(p, l); window.scrollTo(0, y); };
    $app.querySelectorAll('[data-ptab]').forEach(b => b.onclick = () => go(b.dataset.ptab));
    $app.querySelectorAll('[data-plevel]').forEach(b => b.onclick = () => go(cur.cls, b.dataset.plevel));
  }

  function book(id) {
    const all = window.BOOKS || [];
    const i = all.findIndex(b => b.id === id);
    if (i < 0) { location.hash = '#/books'; return; }
    const b = all[i], prev = all[(i - 1 + all.length) % all.length], next = all[(i + 1) % all.length];
    const ser = SER[b.series], col = bookColor(b);
    const bubbles = (b.talk || []).map((t, k) => `<p class="bubble ${k % 2 ? 'b2' : 'b1'}">${esc(t)}</p>`).join('');
    $app.innerHTML = topbar(authNav()) + `
    <main class="book-page">
      <div class="strip-wrap">
        <button class="arrow prev" id="stripPrev" aria-label="${L('이전', 'Previous')}">←</button>
        <div class="bstrip" id="bstrip" tabindex="0" style="--pat:url(assets/patterns/${b.series === 'ees' ? 'logic' : 'phonics'}.svg)">
          <div class="cover-tile" style="--tile:${ser.tint};--dot:${ser.color}"><img src="${b.cover}" alt="${esc(b.title)}"></div>
          ${b.sheets.map(sheet).join('')}
        </div>
        <button class="arrow next" id="stripNext" aria-label="${L('다음', 'Next')}">→</button>
      </div>
      <div class="wrap">
        <p class="strip-note"${/^ws-(pbl|lgr|fm)-/.test(b.id) ? " hidden" : ""}>${b.sheets.some(s => s.img) ? L('표지 옆 장들은 이 책의 수업 내용으로 만든 “그리고 쓰는” 워크시트예요.', 'The pages beside the cover are the draw-and-write worksheets made from this book’s lessons.') : L('표지 옆 장들은 “그리고 쓰는” 워크시트 미리보기 샘플이에요. 실제 워크시트는 책의 수업 내용으로 따로 만들어요.', 'The pages beside the cover are sample previews of the draw-and-write worksheets. The real worksheets will be made separately from the book’s lessons.')}</p>
        <h1 class="book-title" style="color:${col}">${esc(b.title)}</h1>
        <div class="book-cols">
          <div class="book-desc">
            <p class="lead">${L(b.ko, b.en)}</p>
            <p>${b.note ? L(b.note[0], b.note[1]) : L(`${ser.full} (${ser.name}) 시리즈의 ${esc(b.kind)} 책이에요. 책을 배운 뒤에는 워크시트에서 배운 내용을 한 장으로 정리하고, 직접 그리고 써 보며 자기 것으로 만들어요.`, `A ${esc(b.kind)} book in the ${ser.full} (${ser.name}) series. After the book, a worksheet sums up each lesson on one page, and children draw and write to make it their own.`)}</p>
            ${bubbles ? `<h3><mark class="hl-y">${L('책 속 문장', 'In this book')}</mark></h3><div class="bubbles">${bubbles}</div>` : ''}
          </div>
          <aside class="book-side">
            <div class="seal" style="background:${col}"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 4l12 9 15-3 6 14 14 6-3 15 9 12-9 12 3 15-14 6-6 14-15-3-12 9-12-9-15 3-6-14-14-6 3-15-9-12 9-12-3-15 14-6 6-14 15 3z" fill="currentColor"/></svg><span>${b.seal ? b.seal[0] : b.level === 'K' ? 'ELS' : 'Level'}<b>${b.seal ? b.seal[1] : b.level}</b></span></div>
            <h3><mark class="hl-b">${L('이 책은', 'About this book')}</mark></h3>
            <ul class="facts">${b.facts ? b.facts.map(f => `<li>${L(f[0], f[1])}</li>`).join('') : `<li>${ser.name} · ${ser.full}</li><li>${esc(b.kind)}</li><li>${b.level === 'K' ? 'K' : 'Level ' + b.level} · ${b.no}</li>${b.pages ? `<li>${L(b.pages + '쪽', b.pages + ' pages')}</li>` : ''}`}</ul>
            <h3><mark class="hl-g">${L('만나는 방법', 'Where to find it')}</mark></h3>
            <ul class="links">${b.prog ? `<li><a href="#/play/${b.prog}?sample=1">${L('GB Magic Library에서 보기', 'See it in GB Magic Library')}</a></li>` : ''}<li><a href="#/consult">${L('GP INSIGHT에 문의하기', 'Ask GP INSIGHT')}</a></li><li><a href="#/school-login">${L('기관 단체 구매', 'Schools and group orders')}</a></li><li><button class="linkish" id="buyBook">${L('실물 책 구매', 'Buy the printed book')}</button></li></ul>
          </aside>
        </div>
        <nav class="book-nav"><a href="#/books/${prev.id}">← ${esc(prev.title)}</a><a href="#/books/${next.id}">${esc(next.title)} →</a></nav>
      </div>
    </main>${foot()}`;
    bindCommon();
    const strip = document.getElementById('bstrip');
    const step = dir => strip.scrollBy({ left: dir * Math.min(strip.clientWidth * 0.8, 620), behavior: 'smooth' });
    document.getElementById('stripPrev').onclick = () => step(-1);
    document.getElementById('stripNext').onclick = () => step(1);
    document.getElementById('buyBook').onclick = () => toast(L('실제 사이트에서는 판매 회사 쇼핑몰의 이 책 페이지로 이동해요', 'The real site opens this book in the sales company\'s shop'));
  }

  /* ---------- 교육센터: parents pick 시/도 and 구, leave a question, the local counsellor answers ---------- */
  const R = window.REGIONS;
  const METHODS = { phone: () => L('전화', 'Phone call'), sms: () => L('문자', 'Text message'), email: () => L('이메일', 'Email'), site: () => L('사이트에서 답변', 'Answer on the site') };
  const AGES = ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  const ageText = a => L('만 ' + a + '세', 'age ' + a);
  const areaText = q => [q.sido, q.gu, q.dong].filter(Boolean).join(' ');
  const statusBadge = q => q.status === 'answered' ? `<span class="badge ok">${L('답변 완료', 'Answered')}</span>` : `<span class="badge warn">${L('답변 대기', 'Waiting')}</span>`;
  function inquiryCard(q, parentView) {
    const counselor = q.counselor ? (API.raw().counselors.find(c => c.id === q.counselor) || {}).name : L('GP 본사', 'GP head office');
    return `<div class="panel inquiry"><div class="iq-head"><b>${q.id}</b> <span class="dim">${q.at} · ${areaText(q)} · ${ageText(q.child)}</span> ${statusBadge(q)}</div>
      <p class="iq-text">${esc(q.text)}</p>
      ${q.products && q.products.length ? `<div>${q.products.map(id => `<span class="chip ${id}">${prod(id) ? prod(id).name : id}</span>`).join(' ')}</div>` : ''}
      ${q.status === 'answered' ? `<div class="iq-reply"><b>${esc(counselor)}</b> <span class="dim">${q.replyAt}</span><p>${esc(q.reply)}</p></div>`
        : `<p class="dim" style="margin:0">${parentView ? L(`답변 담당: ${counselor} · 연락 방법: ${METHODS[q.method]()}`, `Counsellor: ${counselor} · we will reply by ${METHODS[q.method]().toLowerCase()}`) : ''}</p>`}
    </div>`;
  }
  function seoulMap(cls, picked) {
    return `<div class="seoul" role="group" aria-label="${L('서울 지도', 'Map of Seoul')}">${R.seoulTiles.map(([g, c, r]) => `<button type="button" class="tile-gu ${cls(g)} ${g === picked ? 'picked' : ''}" style="grid-column:${c + 1};grid-row:${r + 1}" data-gu="${g}">${g.replace(/구$/, '')}</button>`).join('')}</div>`;
  }
  // The same kind of map for the other regions, made from real positions (regions.js, tiles). Cities with their own 구 show two lines.
  const tileLabel = g => { const m = g.match(/^(.+)시 (.+)구$/); return m ? `<small>${m[1]}</small>${m[2]}` : (g.length > 2 ? g.replace(/[시군구]$/, '') : g); };
  function areaMap(sido, cls, picked) {
    const t = R.tiles[sido]; if (!t) return '';
    return `<div class="seoul area-map c${t.cols}" style="grid-template-columns:repeat(${t.cols},minmax(0,1fr));grid-template-rows:repeat(${t.rows},44px);max-width:${Math.max(t.cols, 3) * 71 - 4}px" role="group" aria-label="${L(sido + ' 지도', 'Map of ' + sido)}">${t.list.map(e => { const [g, c, r] = e.split('|'); return `<button type="button" class="tile-gu ${cls(g)} ${g === picked ? 'picked' : ''}" style="grid-column:${+c + 1};grid-row:${+r + 1}" data-gu="${g}">${tileLabel(g)}</button>`; }).join('')}</div>`;
  }
  const consultState = { sido: '서울특별시', gu: '', dong: '' };
  async function consult() {
    const s = API.session();
    const fam = s && s.role === 'parent' ? await API.family() : null;
    const st = consultState;
    const gus = R.gu[st.sido] || [];
    const dongs = (st.gu || !gus.length) ? (R.dong[(st.sido + ' ' + st.gu).trim()] || []) : [];
    const c = st.gu ? API.counselorFor(st.sido, st.gu) : null;
    $app.innerHTML = topbar(authNav()) + `
    <main class="wrap consult">
      <section class="hero" style="padding-block:32px 8px">
        <span class="eyebrow">GP INSIGHT</span>
        <h1>${L('우리 동네 GP INSIGHT에게 상담받기', 'Ask the GP INSIGHT near you')}</h1>
        <p>${L('지역을 고르고 궁금한 점을 남겨 주세요. 그 지역의 GP INSIGHT가 답해 드려요. 회원이 아니어도 문의할 수 있어요.', 'Pick your area and leave your question. The GP INSIGHT for that area will answer. You do not need an account.')}</p>
        <div class="mi-about"><b>GP INSIGHT <small>${L('GP 인사이트 · 영어 교육 전문가 상담', 'Advice from English education experts')}</small></b><p>${L('현장 경험과 전문성을 갖춘 영어 교육 전문가들의 맞춤 상담을 만나보세요.', 'Meet English education experts with real classroom experience for advice made for your child.')}</p><em>${L('영어 교육의 모든 궁금증, 전문가와 함께 답을 찾아보세요!', 'Every question about English education: find the answer with an expert!')}</em></div>
      </section>
      <div class="consult-grid">
        <section class="panel">
          <h2>1. ${L('지역 고르기', 'Pick your area')}</h2>
          <div class="form-row area">
            <select id="sido" aria-label="${L('시/도', 'City or province')}">${R.sido.map(x => `<option ${x === st.sido ? 'selected' : ''}>${x}</option>`).join('')}</select>
            <select id="gu" aria-label="${L('시·군·구', 'District')}" ${gus.length ? '' : 'disabled'}><option value="">${gus.length ? L('시·군·구 고르기', 'Pick a district') : L('시·군·구 없음', 'No districts')}</option>${gus.map(x => `<option ${x === st.gu ? 'selected' : ''}>${x}</option>`).join('')}</select>
            <select id="dong" aria-label="${L('읍·면·동', 'Neighbourhood')}" ${dongs.length ? '' : 'disabled'}><option value="">${dongs.length ? L('읍·면·동 고르기', 'Pick a neighbourhood') : L('읍·면·동 (시·군·구를 먼저 골라 주세요)', 'Neighbourhood (pick a district first)')}</option>${dongs.map(x => `<option ${x === st.dong ? 'selected' : ''}>${x}</option>`).join('')}</select>
          </div>
          ${st.sido === '서울특별시' ? `<p class="dim" style="font-size:13px;margin:12px 0 6px">${L('지도에서 구를 눌러도 돼요 (간단한 지도, 샘플)', 'Or tap a district on the map (simplified, sample)')}</p>${seoulMap(g => API.counselorFor('서울특별시', g) ? 'on' : '', st.gu)}` : R.tiles[st.sido] ? `<p class="dim" style="font-size:13px;margin:12px 0 6px">${L('지도에서 시·군·구를 눌러도 돼요 (간단한 지도, 샘플)', 'Or tap a district on the map (simplified, sample)')}</p>${areaMap(st.sido, g => API.counselorFor(st.sido, g) ? 'on' : '', st.gu)}` : ''}
          <div class="note" style="margin-top:12px">${st.gu ? (c ? L(`${st.sido} ${st.gu} 담당: <b>${c.name}</b>`, `Counsellor for ${st.gu}: <b>${c.name}</b>`) : L(`${st.gu}에는 아직 담당 GP INSIGHT가 없어서 GP 본사에서 답해 드려요.`, `No GP INSIGHT for ${st.gu} yet, so GP head office will answer.`)) : !gus.length ? L(`${st.sido}는 시·군·구가 없어서 읍·면·동만 고르면 돼요. GP 본사에서 답해 드려요.`, `${st.sido} has no districts, so just pick the neighbourhood. GP head office will answer.`) : st.sido === '서울특별시' ? L('색칠된 구에는 담당 GP INSIGHT가 있어요.', 'Coloured districts already have a GP INSIGHT.') : L('시·군·구를 고르면 담당 GP INSIGHT가 있는지 알려 드려요.', 'Pick a district to see whether it has a GP INSIGHT.')}</div>
        </section>
        <form class="panel" id="qform" novalidate>
          <h2>2. ${L('문의 남기기', 'Leave your question')}</h2>
          <div class="fields">
            <label>${L('보호자 이름', 'Your name')}<input id="qn" required value="${fam ? esc(fam.name) : ''}"></label>
            <label>${L('연락처 (휴대폰 또는 이메일)', 'Phone or email')}<input id="qc" required value="${fam ? esc(fam.email) : ''}"></label>
            <label>${L('아이 나이', 'Child\'s age')}<select id="qa">${AGES.map(a => `<option value="${a}" ${a === '5' ? 'selected' : ''}>${ageText(a)}</option>`).join('')}</select></label>
            <label>${L('답변받을 방법', 'How to reply')}<select id="qm">${Object.keys(METHODS).map(k => `<option value="${k}" ${k === (fam ? 'site' : 'phone') ? 'selected' : ''}>${METHODS[k]()}</option>`).join('')}</select></label>
          </div>
          <fieldset class="prods"><legend>${L('관심 있는 프로그램 (선택)', 'Programmes you are interested in (optional)')}</legend>
            ${P.map(p => `<label class="switch"><input type="checkbox" value="${p.id}"> ${p.name}</label>`).join('')}
            <label class="switch"><input type="checkbox" value="pbl"> Start PBL</label>
            <label class="switch"><input type="checkbox" value="mathlab"> Math Lab</label>
            <label class="switch"><input type="checkbox" value="essay"> Logic Essay</label>
          </fieldset>
          <label class="full">${L('문의 내용', 'Your question')}<textarea id="qt" rows="5" required placeholder="${L('예: 만 5세 아이에게 어떤 프로그램이 맞을까요?', 'e.g. Which programme suits my 5-year-old?')}"></textarea></label>
          <label class="switch consent"><input type="checkbox" id="qok"> <span>${L('[필수] 상담을 위해 이름, 연락처, 아이 나이, 문의 내용을 수집·이용하는 데 동의해요. 상담이 끝나고 1년 뒤 지워요. 동의하지 않으면 문의할 수 없어요.', '[Required] I agree that my name, contact, child\'s age and question are collected and used to answer me. They are deleted 1 year after the consultation. Without this, the question cannot be sent.')}</span></label>
          <button class="btn primary big" id="qsend">${L('문의 보내기', 'Send my question')}</button>
          <p class="note">${L('샘플이라 실제로 보내지지 않아요. 실제 버전에서는 담당 GP INSIGHT에 알림이 가고, 답변은 선택한 방법으로 와요.', 'Nothing is really sent in the sample. The real version notifies the GP INSIGHT, and the answer comes the way you chose.')}</p>
        </form>
      </div>
    </main>${foot()}`;
    bindCommon();
    document.getElementById('sido').onchange = e => { st.sido = e.target.value; st.gu = ''; st.dong = ''; consult(); };
    document.getElementById('gu').onchange = e => { st.gu = e.target.value; st.dong = ''; consult(); };
    document.getElementById('dong').onchange = e => { st.dong = e.target.value; };
    $app.querySelectorAll('.seoul [data-gu]').forEach(b => b.onclick = () => { st.gu = b.dataset.gu; st.dong = ''; consult(); });
    document.getElementById('qform').onsubmit = async e => {
      e.preventDefault();
      const v = id => document.getElementById(id).value.trim();
      if (!st.gu && (R.gu[st.sido] || []).length) { toast(L('지역(시·군·구)을 골라 주세요', 'Please pick a district')); return; }
      if (!st.dong && dongs.length) { toast(L('읍·면·동을 골라 주세요', 'Please pick a neighbourhood')); return; }
      if (!v('qn') || !v('qc') || !v('qt')) { toast(L('이름, 연락처, 문의 내용을 적어 주세요', 'Please fill in name, contact and question')); return; }
      if (!document.getElementById('qok').checked) { toast(L('개인정보 수집·이용에 동의해야 보낼 수 있어요', 'Please agree to the data use to send')); return; }
      document.getElementById('qsend').disabled = true;
      const res = await API.addInquiry({ sido: st.sido, gu: st.gu, dong: st.dong, name: v('qn'), contact: v('qc'), child: v('qa'), method: v('qm'),
        products: [...document.querySelectorAll('.prods input:checked')].map(i => i.value).filter(id => prod(id)), text: v('qt') });
      modal(`<h2>${L('문의를 받았어요', 'We have your question')}</h2>
        <p style="margin:0">${L(`접수 번호 <b>${res.id}</b>. 답변 담당: ${res.counselor ? res.counselor.name : 'GP 본사'}`, `Reference <b>${res.id}</b>. ${res.counselor ? res.counselor.name : 'GP head office'} will answer.`)}</p>
        <p class="note">${L('답변까지 걸리는 시간은 아직 정하는 중이에요 (예: 영업일 1~2일).', 'How fast we answer is still to decide (for example 1-2 working days).')}</p>
        <button class="btn primary big" id="ok">${L('확인', 'OK')}</button>`);
      document.getElementById('ok').onclick = () => { closeModal(); st.gu = ''; st.dong = ''; location.hash = s && s.role === 'parent' ? '#/family/consults' : '#/'; };
    };
  }

  /* ---------- Counsellor (designated teacher for an area) ---------- */
  async function counselor(view) {
    const { me, items } = await API.counselorInbox('cs1');
    const show = view === 'done' ? items.filter(q => q.status === 'answered') : items.filter(q => q.status !== 'answered');
    const side = `<aside class="side"><div class="who"><b>${me.name}</b>${L('GP INSIGHT 멘토', 'GP INSIGHT mentor')}</div>
      <a href="#/counselor" class="${view !== 'done' ? 'on' : ''}">${L('새 문의', 'New')} <span class="badge warn">${items.filter(q => q.status !== 'answered').length}</span></a>
      <a href="#/counselor/done" class="${view === 'done' ? 'on' : ''}">${L('답변 완료', 'Answered')}</a>
      <div class="note" style="margin-top:10px">${L('맡은 지역', 'Your areas')}: ${me.areas.map(a => a.replace('서울특별시 ', '')).join(', ')}</div></aside>`;
    const body = `<h1>${view === 'done' ? L('답변 완료', 'Answered') : L('새 문의', 'New inquiries')}</h1>
      <p class="sub">${L('맡은 지역에서 들어온 문의만 보여요. 보호자 연락처는 상담에만 써요.', 'Only inquiries from your areas. Use the parent\'s contact only for this consultation.')}</p>
      ${show.map(q => `${inquiryCard(q, false)}
        <div class="panel contact-row"><span>${esc(q.name)} · ${esc(q.contact)} · ${METHODS[q.method]()}</span>
        ${q.status !== 'answered' ? `<form class="reply" data-q="${q.id}"><textarea rows="3" required placeholder="${L('답변 쓰기', 'Write your answer')}"></textarea>
          <div class="form-row"><button class="btn primary">${L('답변 보내기', 'Send answer')}</button><button type="button" class="btn" data-called="${q.id}">${L('전화로 상담했어요', 'I answered by phone')}</button></div></form>` : ''}</div>`).join('') || `<p class="dim">${L('지금은 없어요.', 'Nothing here right now.')}</p>`}`;
    $app.innerHTML = topbar(authNav()) + `<div class="wrap shell">${side}<main class="main">${body}</main></div>`;
    bindCommon();
    $app.querySelectorAll('form.reply').forEach(f => f.onsubmit = async e => {
      e.preventDefault(); const t = f.querySelector('textarea').value.trim();
      if (!t) { toast(L('답변을 적어 주세요', 'Please write an answer')); return; }
      await API.answerInquiry(f.dataset.q, t, 'site'); toast(L('답변을 보냈어요 (샘플)', 'Answer sent (sample)')); counselor(view);
    });
    $app.querySelectorAll('[data-called]').forEach(b => b.onclick = async () => { await API.answerInquiry(b.dataset.called, L('전화로 상담을 마쳤어요.', 'Answered by phone.'), 'phone'); toast(L('완료로 표시했어요', 'Marked as answered')); counselor(view); });
  }

  /* ---------- Child login at school: class code → face → picture password ---------- */
  const kidState = { code: '', cls: null, kid: null, tries: [] };
  async function kid() {
    // A small way out for adults in the corner (8 Dec 2026). On a real classroom tablet it would sit behind a teacher-only press-and-hold.
    const ses = API.session(), back = ses && (ses.role === 'teacher' || ses.role === 'admin') ? [ROLE_HOME[ses.role], ses.role === 'admin' ? L('원장님 화면으로', 'Back to principal') : L('선생님 화면으로', 'Back to teacher')] : ['#/school-login', L('기관·선생님 로그인으로', 'Back to school log-in')];
    const box = inner => { $app.innerHTML = `<div class="kidzone"><a class="kid-exit" href="${back[0]}">← ${back[1]}</a><div class="kidbox">${inner}</div></div>`; };
    if (!kidState.cls) {
      try { const saved = localStorage.getItem('gpdemo.tabletClass'); if (saved) kidState.cls = await API.findClass(saved); } catch (e) {}
    }
    if (!kidState.cls) {
      const keys = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');
      box(`<span class="teacher-note">${L('선생님이 이 태블릿에서 한 번만 해요 · 예시 코드', 'The teacher does this once on each tablet · example code')} <b>SUN482</b></span>
        <h1>${L('반 코드를 넣어 주세요', 'Type the class code')}</h1>
        <div class="codeinput">${[0, 1, 2, 3, 4, 5].map(i => `<span>${kidState.code[i] || ''}</span>`).join('')}</div>
        <div class="keys">${keys.map(k => `<button data-k="${k}">${k}</button>`).join('')}<button class="wide" data-k="del">⌫ ${L('지우기', 'Delete')}</button><button class="wide" data-k="qr">${L('QR 스캔 (샘플)', 'Scan QR (sample)')}</button></div>`);
      $app.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
        const k = b.dataset.k;
        if (k === 'home') { location.hash = '#/school-login'; return; }
        if (k === 'del') kidState.code = kidState.code.slice(0, -1);
        else if (k === 'qr') kidState.code = 'SUN482';
        else if (kidState.code.length < 6) kidState.code += k;
        if (kidState.code.length === 6) {
          const c = await API.findClass(kidState.code);
          if (c) { kidState.cls = c; try { localStorage.setItem('gpdemo.tabletClass', c.code); } catch (e) {} }
          else { toast(L('없는 반 코드예요', 'No class has this code')); kidState.code = ''; }
        }
        kid();
      });
      return;
    }
    const sch = await API.school();
    const kids = sch.students.filter(s => s.classId === kidState.cls.id);
    if (sch.licence.state === 'paused') {
      box(`<div style="font-size:64px">😴</div><h1>${L('지금은 쉬는 시간이에요', 'It is rest time now')}</h1><p>${L('선생님께 말해 주세요.', 'Please tell your teacher.')}</p><span class="teacher-note">${L('선생님께: GP가 이용권을 잠시 멈췄어요', 'For the teacher: GP has paused the licence')}</span>`);
      return;
    }
    if (!kidState.kid) {
      box(`<h1>${L(`${kidState.cls.name} 친구, 내 얼굴을 눌러요!`, `${kidState.cls.name}, tap your face!`)}</h1>
        <div class="faces">${kids.map(k => `<button data-s="${k.id}"><img src="${face(k.face)}" alt="">${k.name}</button>`).join('') || `<p>${L('이 반에는 아직 친구가 없어요 (샘플은 해바라기반만 채워져 있어요)', 'No children in this class yet (only 해바라기반 is filled in for the sample)')}</p>`}</div>
        <button class="btn ghost" id="forget">${L('이 태블릿의 반 바꾸기 (선생님)', 'Change this tablet\'s class (teacher)')}</button>`);
      $app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { kidState.kid = kids.find(k => k.id === b.dataset.s); kidState.tries = []; kid(); });
      document.getElementById('forget').onclick = () => { try { localStorage.removeItem('gpdemo.tabletClass'); } catch (e) {} kidState.cls = null; kidState.code = ''; kid(); };
      return;
    }
    const k = kidState.kid;
    if (kidState.tries.length < 3) {
      const grid = ['🍎', '⭐', '🐱', '🚗', '🌈', '🐟', '🌻', '🎈', '🐻'];
      box(`<img src="${face(k.face)}" alt="" style="width:90px;height:90px;border-radius:50%;background:var(--brand-soft)">
        <h1>${L(`${k.name}, 내 그림 비밀번호를 차례로 눌러요`, `${k.name}, tap your secret pictures in order`)}</h1>
        <span class="teacher-note">${L('샘플 정답', 'Sample answer')}: ${k.picPass.join(' ')}</span>
        <div class="dots3">${[0, 1, 2].map(i => `<i class="${i < kidState.tries.length ? 'on' : ''}"></i>`).join('')}</div>
        <div class="pics">${grid.map(g => `<button data-p="${g}">${g}</button>`).join('')}</div>
        <button class="btn ghost" id="back">← ${L('내 얼굴이 아니에요', 'That\'s not me')}</button>`);
      $app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
        const want = k.picPass[kidState.tries.length];
        if (b.dataset.p === want) { b.classList.add('hit'); kidState.tries.push(want); if (kidState.tries.length === 3) API.track({ who: k.id, kind: 'login', cls: kidState.cls.id }); setTimeout(kid, 250); }
        else { b.classList.add('miss'); kidState.tries = []; setTimeout(kid, 450); }
      });
      document.getElementById('back').onclick = () => { kidState.kid = null; kid(); };
      return;
    }
    const open = P.filter(p => kidState.cls.months[p.id]);
    box(`<img src="${face(k.face)}" alt="" style="width:90px;height:90px;border-radius:50%;background:var(--brand-soft)">
      <h1>${L(`안녕, ${k.name}! 무엇을 할까?`, `Hi, ${k.name}! What shall we play?`)}</h1>
      <div class="kidtiles">${open.map(p => { const ext = GPFIS_SAMPLE[p.id]; return `<a data-play="${p.id}" href="${ext || `#/play/${p.id}?school=${encodeURIComponent(kidState.cls.name + ' · ' + k.name)}`}" ${ext ? 'target="_blank" rel="noopener"' : ''}>${artBox(p.id)}<b>${p.name}</b></a>`; }).join('')}</div>
      <button class="btn ghost" id="done">${L('다 했어요 (다음 친구)', 'All done (next child)')}</button>`);
    document.getElementById('done').onclick = () => { kidState.kid = null; kidState.tries = []; kid(); };
    $app.querySelectorAll('[data-play]').forEach(a => a.addEventListener('click', () => API.track({ who: k.id, kind: 'play', cls: kidState.cls.id, prog: a.dataset.play, mins: 0 })));
  }

  /* ---------- 관리자 site (admin.html, 8 Dec 2026) ----------
     GP staff work on a separate address that no customer page links to (real version: e.g. admin.gpeis.co.kr).
     Same data as the customer site; its own log-in: GP e-mail, password, then a 6-digit code. Everything opened is logged. */
  let admStep = 0, admWho = '', admEmail = 'gp-admin@gpeis.co.kr';   // the e-mail decides the account: 본사 or one 지사 (as in the real site)
  const HQ_EMAIL = 'gp-admin@gpeis.co.kr';
  function adminLoginPage() {
    $app.innerHTML = topbar('') + `
    <main class="wrap"><div class="auth adm-login">
      <span class="adm-lock">🔒 ${L('GP 직원 전용', 'GP staff only')}</span>
      ${admStep === 0 ? `
      <h1>${L('GPEIS 관리자', 'GPEIS admin')}</h1>
      <p>${L('admin.gpeis.co.kr (예시) · 고객 화면 어디에도 링크가 없는 주소예요.', 'admin.gpeis.co.kr (example) · no customer page links to this address.')}</p>
      <form id="admF" class="adm-form">
        <label>${L('GP 이메일', 'GP e-mail')}<input name="em" id="admEm" value="${esc(admEmail)}" autocomplete="off"></label>
        <label>${L('비밀번호', 'Password')}<input name="pw" type="password" value="sample-only" autocomplete="off"></label>
        <div class="err" id="admErr" style="color:var(--warn);font-size:13px"></div>
        <button class="btn primary big" type="submit">${L('다음', 'Next')}</button></form>
      <details class="adm-sample"><summary>${L('샘플 계정 보기', 'Sample accounts')}</summary><p>${L('실제로는 사람마다 자기 계정 하나로 로그인하고, 계정이 본사인지 어느 지사인지 정해요. 샘플에서는 아래 이메일을 쓰면 돼요 (비밀번호는 그대로).', 'In the real site everyone logs in with their own account, and the account decides head office or which branch. In the sample, use one of these e-mails (keep the password).')}</p>
        <ul><li><code>${HQ_EMAIL}</code> · ${L('GP 본사', 'GP head office')}</li>${API.branches().filter(b => b.status === 'on').map(b => `<li><code>${esc(b.contact)}</code> · ${esc(b.name)}</li>`).join('')}</ul></details>` : `
      <h1>${L('2단계 인증', 'Two-step check')}</h1>
      <p>${admWho ? L(`<b>${esc((API.branches().find(b => b.id === admWho) || {}).name || '')}</b> 계정이에요. `, `<b>${esc((API.branches().find(b => b.id === admWho) || {}).name || '')}</b> account. `) : L('<b>GP 본사</b> 계정이에요. ', '<b>GP head office</b> account. ')}${L('휴대폰으로 보낸 6자리 코드를 입력하세요.', 'Type the 6-digit code sent to your phone.')}</p>
      <form id="admF" class="adm-form">
        <label>${L('인증 코드', 'Code')}<input name="code" class="adm-code" value="482913" maxlength="6" inputmode="numeric"></label>
        <button class="btn primary big" type="submit">${L('로그인', 'Log in')}</button>
        <button class="btn ghost" type="button" id="admBack">${L('← 이메일 다시 입력', '← Back')}</button></form>`}
      <ul class="adm-notes"><li>${L('카카오·네이버 로그인은 쓰지 않고 GP 계정 + 2단계 인증만 써요.', 'No Kakao or Naver log-in here: GP account plus a two-step code only.')}</li>
        <li>${L('가족·기관 정보를 열 때마다 누가, 언제, 왜 봤는지 기록돼요.', 'Every time family or school details are opened, who, when and why is recorded.')}</li>
        <li>${L('같은 데이터를 쓰지만 고객 사이트와 주소·로그인이 따로예요.', 'Same data as the customer site, but a separate address and log-in.')}</li></ul>
    </div></main>`;
    document.getElementById('admF').onsubmit = async e => {
      e.preventDefault();
      if (admStep === 0) {
        const em = document.getElementById('admEm').value.trim().toLowerCase(), err = document.getElementById('admErr');
        const b = API.branches().find(x => (x.contact || '').toLowerCase() === em);
        if (em === HQ_EMAIL) admWho = '';
        else if (b && b.status === 'on') admWho = b.id;
        else { err.textContent = b ? L(`${b.name}는 아직 로그인할 수 없어요 (${b.status === 'ready' ? '준비 중' : '멈춤'}). 본사에 문의하세요.`, `${b.name} cannot log in yet (${b.status === 'ready' ? 'getting ready' : 'stopped'}). Ask head office.`) : L('GP 관리자 계정이 아니에요. 이메일을 확인해 주세요.', 'This is not a GP admin account. Check the e-mail.'); return; }
        admEmail = em; admStep = 1; adminLoginPage(); return;
      }
      e.submitter && (e.submitter.disabled = true);
      await API.login('staff', 'gp-2fa', admWho ? { branch: admWho } : {}); admStep = 0; location.hash = '#/'; render();
    };
    const back = document.getElementById('admBack'); if (back) back.onclick = () => { admStep = 0; adminLoginPage(); };
  }
  function adminSite(parts) {
    const s = API.session();
    if (!s || s.role !== 'staff') return adminLoginPage();
    if (!parts.length || parts[0] !== 'staff') return staff('');
    return staff(parts[1], parts[2]);
  }

  /* ---------- Router ---------- */
  async function render(keepScroll) {
    closeModal();
    const [path, qs] = (location.hash.slice(1) || '/').split('?');
    const q = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    const s = API.session();
    const need = role => { if (!s || s.role !== role) { location.hash = role === 'parent' ? '#/login' : '#/school-login'; return false; } return true; };
    if (!keepScroll) window.scrollTo(0, 0);
    if (window.GP_ADMIN) return adminSite(parts);
    if (!parts.length) return home();
    switch (parts[0]) {
      case 'login': return login();
      case 'school-login': return schoolLogin();
      case 'family': if (!need('parent')) return; return parts[1] ? parentArea(parts[1]) : family();
      case 'play': return play(parts[1], q);
      case 'teacher': if (!need('teacher')) return; return teacher(parts[1], parts[2]);
      case 'visit-teacher': if (!need('gpfteacher')) return; return visitTeacher();
      case 'admin': if (!need('admin')) return; return admin(parts[1]);
      case 'staff': location.replace('admin.html#/' + parts.join('/')); return;   // the GP staff area lives on the separate admin site
      case 'about': { about(); const t = q.get('p') && document.querySelector('.program.' + q.get('p')); if (t) setTimeout(() => t.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60); return; }
      case 'activities': return activities();
      case 'friends': return friendsPage(parts[1]);
      case 'app': return appGuide();
      case 'open': return openSoon(q.get('p'));
      case 'programs': return home();   // opens at the top, with the banner (until 11 Nov it slid down to the programme cards)
      case 'books': return parts[1] ? book(parts[1]) : books(q.get('p'), q.get('l'));
      case 'consult': ['sido', 'gu', 'dong'].forEach(k => { if (q.get(k) !== null) consultState[k] = q.get(k); }); return consult();   // #/consult?sido=경기도&gu=수원시 장안구 opens with an area picked (for pictures)
      case 'counselor': if (!need('counselor')) return; return counselor(parts[1]);
      case 'kid': return kid();
      default: return home();
    }
  }
  window.addEventListener('hashchange', () => render());
  // The other tab changed the shared data (e.g. a teacher opened a lesson while the 관리자 site is open): redraw, unless a dialog or a form field is in use.
  window.addEventListener('gpdemo:change', () => {
    const ae = document.activeElement;
    if (!$modal.hidden || (ae && ae.matches && ae.matches('input,textarea,select'))) return;
    if (window.GP_ADMIN || /^#\/(teacher|admin|kid)/.test(location.hash)) render(true);
  });
  /* 11 Dec: when a GP FRIENDS screen is shown inside this page, its 알림톡 preview floats on THIS page (always on screen),
     not at the bottom of the frame. It reads the GP FRIENDS sample data and updates when the frame saves. */
  const gpk = document.createElement('div'); gpk.id = 'gpk'; gpk.hidden = true; document.body.appendChild(gpk);
  let gpkOpen = false;
  const gpkDraw = () => {
    const on = !!$app.querySelector('iframe.gpf-frame');
    gpk.hidden = !on; document.documentElement.classList.toggle('gpk-open', on && gpkOpen);
    if (!on) return;
    const n = ((gpfDb() || {}).notices || []);
    gpk.className = gpkOpen ? 'open' : '';
    gpk.innerHTML = gpkOpen
      ? `<header><span>📱 ${L('알림톡 미리보기', 'KakaoTalk preview')} <small>${L('실제로 보내지 않음', 'not really sent')} · ${n.length}</small></span><button type="button" data-gpk>${L('접기', 'Fold')} ›</button></header>
         <div class="gpk-list">${n.slice(0, 30).map(x => `<div class="gpk-item"><div class="gpk-to">${L('알림톡', 'KakaoTalk')} → ${esc(x.to)}</div><div class="gpk-text">${esc(x.text)}</div><div class="gpk-at">${esc(x.at)}</div></div>`).join('') || `<p class="dim" style="text-align:center;margin:30px 10px">${L('아직 보낸 알림톡이 없어요.<br>신청·확정·출발을 누르면 여기에 떠요.', 'Nothing sent yet.<br>Sign-ups, confirmations and departures show here.')}</p>`}</div>`
      : `<button type="button" class="gpk-btn" data-gpk title="${L('알림톡 미리보기', 'KakaoTalk preview')}"><span class="gpk-ic">💬</span>${n.length ? `<b class="gpk-n">${n.length > 99 ? '99+' : n.length}</b>` : ''}<span class="gpk-lb">${L('알림톡', 'KakaoTalk')}</span></button>`;
    gpk.querySelector('[data-gpk]').onclick = () => { gpkOpen = !gpkOpen; gpkDraw(); };
  };
  new MutationObserver(gpkDraw).observe($app, { childList: true });
  window.addEventListener('storage', e => { if (e.key === 'gpf-demo-v2') gpkDraw(); });
  paintBar();
  render();
})();
