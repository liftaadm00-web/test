/* 성분에진심 쇼핑몰 메인 (아임웹용)
   - 메인 페이지에서 템플릿 칸 대신 이 화면을 보여 줍니다. 아래쪽 푸터는 아임웹 것을 그대로 씁니다.
   - 주소 뒤에 ?lifta=0 을 붙이면 원래 템플릿 화면을 볼 수 있습니다.
   - 문구, 가격, 구매 주소는 아임웹 Body 코드의 window.LIFTA 에서 바꿉니다. */
(function () {
  'use strict';

  /* ===== 여기만 수정하세요 ===== */
  var SET = {
    buyUrl: '',   // 아임웹에 상품을 등록한 뒤 상품 주소를 넣으면 구매 버튼이 켜집니다
    price: '',    // 예: '39,000원'

    heroTitle: '식사 전에 1포 삼키고\n즐겁게 먹자',
    heroText: '밥, 빵, 면, 떡 먹기 전에 한 포. 물 한 모금으로 삼키는 식전단백질 비포밀입니다.',
    facts: [['4g', '1포당 단백질'], ['0g', '당류'], ['24kcal', '1포당 열량'], ['3mm', '삼키기 편한 알갱이']],

    productName: '식전단백질 비포밀',
    productText: '동물성 단백질과 식물성 단백질을 함께 담은 스틱형 단백질입니다. 가방에 넣고 다니다가 식사 전에 물과 함께 드세요.',
    specs: [
      ['동물성 단백질', '분리유청단백, 분리유단백 (미국)'],
      ['식물성 단백질', '분리완두단백 (싱가포르)'],
      ['섭취 방법', '1일 2~3회, 1회 1포'],
      ['넣지 않은 것', '설탕, 감미료, 방부제, 유당, 착색료, GMO']
    ],

    steps: [
      ['물 한 모금을 준비해요', '50ml 정도면 충분합니다.'],
      ['1포를 뜯어 입에 머금어요', '손으로 쉽게 뜯는 이지컷 포장입니다.'],
      ['물과 함께 삼켜요', '식사 5~15분 전이 좋습니다. 한 번에 어려우면 두 번에 나누어 드세요.']
    ],

    brandTitle: '없어야 할 성분은\n없어야 합니다',
    brand: [
      ['근거를 보고 설계합니다', '최신 생명과학 연구와 논문을 바탕으로 제품을 설계합니다.'],
      ['원료를 고르는 기준이 있습니다', '원료 선택이 제품의 가치라 믿고, 성분에진심의 기준을 통과한 원료만 사용합니다.'],
      ['매일 이어갈 수 있게 만듭니다', '실제 식습관과 불편함에서 출발해 바쁜 날에도 꾸준히 먹을 수 있는 제품을 만듭니다.']
    ],
    proof: [
      ['HACCP 인증 시설', '식품안전관리기준 인증을 받은 전문 공장에서 생산합니다.'],
      ['국내 특허 2건', '제10-1867768호, 제10-2004204호'],
      ['굽고 건조하는 방식', '기름에 튀기지 않습니다.']
    ],

    score: '4.88',
    scoreNote: '5점 만점, 2026년 12월 사전구매 총 평점',
    reviews: [
      ['단백질 챙겨먹기 귀찮았는데 완전 가볍고 간편해요', 'ador******'],
      ['달지 않고 깔끔해서 좋아요. 어머니도 사드렸어용!', 'mink***']
    ],

    faq: [
      ['언제, 어떻게 먹어야 하나요?', '아침, 점심, 저녁 식사 5~15분 전을 권하지만 편한 시간에 드셔도 됩니다. 1회 1포를 충분한 물과 함께 드세요.'],
      ['유당불내증이 있어도 먹을 수 있나요?', '유당을 뺀 락토프리 제품입니다. 다만 우유에서 얻은 단백질이 들어 있으니 우유 알레르기가 있다면 드시지 마세요.'],
      ['아이나 임산부가 먹어도 되나요?', '어린이는 보호자의 지도 아래 드세요. 임산부와 수유부는 전문의와 상담한 뒤 드시기를 권합니다.'],
      ['알갱이를 삼키기 어려우면 어떻게 하나요?', '1포를 두 번에 나누어 물과 함께 드세요.']
    ],

    refundTitle: '만족하지 못하면 환불해 드립니다',
    refundText: '개봉해서 드셨더라도 30일 이내라면 조건 없이 환불해 드립니다.'
  };
  /* ===== 수정 영역 끝 ===== */
  // 아임웹 Body 코드에 적은 값이 있으면 그 값을 씁니다
  var mine = window.LIFTA || {};
  Object.keys(SET).forEach(function (k) {
    if (typeof mine[k] === typeof SET[k] && mine[k].length) SET[k] = mine[k];
  });

  var me = document.currentScript;
  var BASE = me && me.src ? me.src.replace(/[^\/]*$/, '') : 'https://cdn.jsdelivr.net/gh/liftaadm00-web/test@main/';
  var FONT = 'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

  var CSS = `
:host{all:initial;display:block}
*{box-sizing:border-box;min-width:0;margin:0}
.page{--green:#064635;--leaf:#549263;--sand:#f5ebe2;--tan:#e8cdb2;--sun:#ffbe5a;color-scheme:only light;font:400 17px/1.65 "Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#17211c;background:#fff;word-break:keep-all;overflow-wrap:anywhere}
.in{max-width:1200px;margin:auto}
section{padding:clamp(56px,8vw,112px) max(5vw,20px)}
h1,h2{font-weight:800;letter-spacing:-.03em;line-height:1.2;white-space:pre-line}
h1{font-size:clamp(32px,3.9vw,52px)}h2{font-size:clamp(28px,3.6vw,42px)}h3{font-size:19px;font-weight:700;line-height:1.4}
img{display:block;width:100%;object-fit:cover}
button,.buy{font:inherit;cursor:pointer;border:0}
.buy{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 32px;border-radius:8px;background:var(--green);color:#fff;font-weight:700;text-decoration:none}
.buy:hover{background:#0a5b45}.buy[disabled]{background:#d9ddd9;color:#4a544e;cursor:default}
:focus-visible{outline:3px solid var(--sun);outline-offset:3px}
nav{display:flex;align-items:center;gap:24px;padding:12px max(5vw,20px);border-bottom:1px solid #e9e4dc}
nav img{width:44px;height:44px}nav b{font-size:18px;margin-left:-12px;margin-right:auto;white-space:nowrap}
nav button{background:none;min-height:44px;color:inherit;white-space:nowrap}nav button:hover{text-decoration:underline;text-underline-offset:5px}
nav a{display:inline-flex;align-items:center;min-height:44px;color:inherit;text-decoration:none;white-space:nowrap}nav a:hover{text-decoration:underline;text-underline-offset:5px}
.hero{padding:0;background:#f4ebe3;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:stretch}
.hero>div{padding:clamp(40px,6vw,96px) 32px clamp(40px,6vw,96px) max(5vw,20px,calc((100vw - 1200px)/2));align-self:center}
.hero p{margin:20px 0 32px;max-width:28em}.hero img{height:100%;min-height:440px;max-height:680px;object-position:right center}
.facts{padding-block:36px;background:var(--green);color:#fff}
.facts .in{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
.facts b{display:block;font-size:clamp(30px,4vw,46px);line-height:1.15;font-weight:800;color:#ffd68a}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,5vw,72px);align-items:center}
.big{aspect-ratio:1/.86;border-radius:12px;background:var(--sand)}
.th{display:flex;gap:10px;margin-top:10px}.th button{padding:0;width:76px;height:66px;border-radius:8px;overflow:hidden;opacity:.65}.th img{height:100%}
.th [aria-pressed=true]{opacity:1;box-shadow:0 0 0 2px var(--green)}
.item p{margin:14px 0 24px}dl{border-top:2px solid var(--green);margin-bottom:24px}
dl div{display:grid;grid-template-columns:8em 1fr;gap:12px;padding:13px 0;border-bottom:1px solid #e4dfd6}dt{font-weight:700}dd{margin:0}
.price{font-size:28px;font-weight:800;margin-bottom:16px}.item .buy{width:100%}.item small{display:block;margin-top:10px;font-size:14px;color:#56605a}
.how{background:var(--sand)}.how img{border-radius:12px;aspect-ratio:1/.9}
ol{list-style:none;padding:0;margin-top:32px}ol li{padding:20px 0;border-top:1px solid #d9c6b2}ol p{color:#4b554f}
.brand{background:var(--green);color:#fff;padding:0}.brand .two{gap:0;align-items:stretch}
.brand .txt{padding:clamp(56px,7vw,104px) max(5vw,20px) clamp(56px,7vw,104px) max(5vw,20px,calc((100vw - 1200px)/2))}
.brand .txt div{margin-top:26px}.brand p{color:#dce8e1}.brand img{height:100%;min-height:320px}
.proof{padding-block:clamp(40px,5vw,64px)}.proof .in{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}.proof p{color:#4b554f;margin-top:4px}
.rev{background:var(--tan)}.rev .in{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;align-items:stretch}
.score b{display:block;font-size:clamp(68px,9vw,112px);line-height:1;font-weight:800;letter-spacing:-.04em;color:var(--green);margin:14px 0 10px}
.score span{font-size:15px}blockquote{background:#fff;border-radius:12px;padding:28px;display:flex;flex-direction:column;justify-content:space-between;gap:28px;font-size:20px;font-weight:600;line-height:1.5}cite{font:400 15px/1.4 inherit;font-style:normal;font-size:15px;font-weight:400;color:#56605a}
.faq .in{max-width:860px}details{border-bottom:1px solid #ddd8cf}.faq h2{margin-bottom:24px}
summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;padding:20px 0;font-weight:700;font-size:18px}summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-size:26px;line-height:1;font-weight:400;color:var(--leaf)}details[open] summary::after{content:"\\2212"}details p{padding:0 32px 22px 0;color:#3f4943}
.refund{background:var(--sun);padding-block:clamp(44px,5vw,72px)}.refund .in{display:flex;justify-content:space-between;align-items:center;gap:28px;flex-wrap:wrap}.refund p{margin-top:8px}
@media(max-width:820px){
.hero,.two,.proof .in,.rev .in{grid-template-columns:minmax(0,1fr)}
.hero>div{padding:44px 20px 32px}.hero img{min-height:0;height:auto}
.facts .in{grid-template-columns:repeat(2,minmax(0,1fr))}
nav{gap:14px}nav b{margin-left:-4px}nav .m{display:none}.proof .in{gap:22px}.brand .txt{padding:56px 20px}.brand img{height:260px;min-height:0}
dl div{grid-template-columns:6.6em 1fr}.refund .buy{width:100%}}`;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
  }
  function pic(n, alt, more) { return '<img src="' + esc(BASE + 'img/' + n) + '" alt="' + esc(alt) + '" ' + (more || 'loading="lazy"') + '>'; }
  function rows(a, f) { return a.map(f).join(''); }

  function html() {
    var ok = /^(https?:\/\/|\/)/.test(SET.buyUrl);
    var shots = [['box.jpg', '비포밀 상자와 스틱'], ['sticks.jpg', '비포밀 스틱 포장'], ['beads.jpg', '스틱과 단백질 알갱이'], ['palm.jpg', '손바닥 위의 3mm 알갱이']];
    return '<nav aria-label="쇼핑몰 메뉴">' + pic('logo.png', '', 'width="44" height="44"') + '<b>성분에진심</b>' +
      '<button class="m" data-go="item">제품</button><button class="m" data-go="how">섭취 방법</button><button class="m" data-go="brand">브랜드</button><button class="m" data-go="rev">후기</button><button class="m" data-go="faq">자주 묻는 질문</button><a href="/shop_mypage">마이페이지</a><a href="/shop_cart">장바구니</a></nav>' +
      '<section class="hero"><div><h1>' + esc(SET.heroTitle) + '</h1><p>' + esc(SET.heroText) + '</p><button class="buy" data-go="item">제품 보기</button></div>' + pic('box.jpg', '식전단백질 비포밀 상자와 스틱 두 포', 'width="1080" height="826"') + '</section>' +
      '<section class="facts"><div class="in">' + rows(SET.facts, function (x) { return '<div><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</div>'; }) + '</div></section>' +
      '<section class="item"><div class="in two"><div>' + pic(shots[0][0], shots[0][1], 'class="big"') +
      '<div class="th">' + rows(shots, function (x, i) { return '<button data-shot="' + x[0] + '" aria-label="' + x[1] + ' 사진 보기" aria-pressed="' + (!i) + '">' + pic(x[0], '') + '</button>'; }) + '</div></div>' +
      '<div><h2>' + esc(SET.productName) + '</h2><p>' + esc(SET.productText) + '</p><dl>' + rows(SET.specs, function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }) + '</dl>' +
      (SET.price ? '<div class="price">' + esc(SET.price) + '</div>' : '') +
      (ok ? '<a class="buy" href="' + esc(SET.buyUrl) + '">구매하기</a>' : '<button class="buy" disabled>판매 준비 중</button><small>상품이 등록되면 가격과 구매 버튼이 열립니다.</small>') + '</div></div></section>' +
      '<section class="how"><div class="in two">' + pic('hand.jpg', '식탁 앞에서 비포밀 스틱을 든 손') + '<div><h2>이렇게 섭취하세요</h2><ol>' + rows(SET.steps, function (x) { return '<li><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></li>'; }) + '</ol></div></div></section>' +
      '<section class="brand"><div class="two"><div class="txt"><h2>' + esc(SET.brandTitle) + '</h2>' + rows(SET.brand, function (x) { return '<div><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }) + '</div>' + pic('texture.jpg', '구슬 모양의 단백질 알갱이') + '</div></section>' +
      '<section class="proof"><div class="in">' + rows(SET.proof, function (x) { return '<div><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }) + '</div></section>' +
      '<section class="rev"><div class="in"><div class="score"><h2>구매자 후기</h2><b>' + esc(SET.score) + '</b><span>' + esc(SET.scoreNote) + '</span></div>' + rows(SET.reviews, function (x) { return '<blockquote>' + esc(x[0]) + '<cite>' + esc(x[1]) + '</cite></blockquote>'; }) + '</div></section>' +
      '<section class="faq"><div class="in"><h2>자주 묻는 질문</h2>' + rows(SET.faq, function (x, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }) + '</div></section>' +
      '<section class="refund"><div class="in"><div><h2>' + esc(SET.refundTitle) + '</h2><p>' + esc(SET.refundText) + '</p></div><button class="buy" data-go="item">제품 보기</button></div></section>';
  }

  function start() {
    var slot = document.getElementById('lifta-main');
    var home = /^\/(index)?$/.test(location.pathname);
    if (!slot && (!home || /[?&]lifta=0(&|$)/.test(location.search))) return;
    var old = document.getElementById('lifta-root');
    if (old) old.remove();

    var font = document.createElement('link');
    font.rel = 'stylesheet'; font.href = FONT;
    document.head.appendChild(font);

    var root = document.createElement('div');
    root.id = 'lifta-root';
    var box = root.attachShadow({ mode: 'open' });
    box.innerHTML = '<style>' + CSS + '</style><div class="page">' + html() + '</div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.go) {
        var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        box.querySelector('.' + b.dataset.go).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
      }
      if (b.dataset.shot) {
        var big = box.querySelector('.big');
        big.src = b.querySelector('img').src;
        big.alt = b.getAttribute('aria-label').replace(' 사진 보기', '');
        box.querySelectorAll('[data-shot]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      }
    });

    if (slot) return void slot.appendChild(root);

    // 템플릿의 머리글과 칸을 숨기고 푸터 위에 넣습니다
    var head = document.getElementById('doz_header_wrap');
    var hide = document.createElement('style');
    hide.textContent = '#doz_header_wrap,#lifta-root~.section_wrap{display:none!important}';
    document.head.appendChild(hide);
    if (head) head.after(root);
    else document.body.insertBefore(root, document.body.firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
