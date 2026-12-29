/* LIFTA 메인 페이지 시안 (아임웹용)
   - 메인 주소 뒤에 ?lifta=1 을 붙였을 때만 보입니다. 일반 방문자에게는 보이지 않습니다.
   - 코드 위젯에 <div id="lifta-main"></div> 를 넣은 페이지에서는 그 자리에 항상 보입니다.
   - Shadow DOM 안에 그리므로 기존 사이트 디자인과 서로 영향을 주지 않습니다. */
(function () {
  'use strict';

  /* ===== 여기만 수정하세요 ===== */
  var SET = {
    color: '#ffe600',
    title: '필요한 일을\n한 단계 위로',
    text: '연동 테스트용 문구입니다. 실제 회사 소개로 바꿔 넣을 자리입니다.',
    button: '살펴보기',
    listTitle: '하는 일',
    list: [
      { name: '서비스 하나', text: '첫 번째 서비스 설명이 들어갑니다.' },
      { name: '서비스 둘', text: '두 번째 서비스 설명이 들어갑니다.' },
      { name: '서비스 셋', text: '세 번째 서비스 설명이 들어갑니다.' }
    ],
    endTitle: '문의를 기다립니다',
    endText: '연락처나 문의 페이지 안내가 들어갈 자리입니다.'
  };
  /* ===== 수정 영역 끝 ===== */

  var CSS = [
    ':host{all:initial;display:block}',
    '*{box-sizing:border-box;min-width:0;margin:0}',
    '.page{font:16px/1.6 Pretendard,"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#111;background:#fff;word-break:keep-all;overflow-wrap:anywhere}',
    'section{padding:clamp(48px,7vw,96px) max(5vw,20px)}',
    '.in{max-width:1160px;margin:auto}',
    '.hero{background:#d8d8d4}',
    '.hero .in{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px;align-items:center}',
    'h1{font-size:clamp(34px,5vw,56px);line-height:1.15;font-weight:700;letter-spacing:-.03em;white-space:pre-line}',
    'h2{font-size:clamp(26px,3vw,36px);line-height:1.2;letter-spacing:-.02em}',
    'h3{font-size:20px}',
    '.hero p{margin:20px 0 28px;max-width:32em}',
    'button{font:inherit;font-weight:600;min-height:48px;padding:0 28px;border:0;background:#111;color:#fff;cursor:pointer}',
    'button:hover{background:#333}button:focus-visible{outline:3px solid #111;outline-offset:3px}',
    'svg{display:block;width:100%;height:auto}',
    'ul{list-style:none;padding:0;margin-top:32px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}',
    'li{border-top:2px solid #111;padding-top:18px}li p{margin-top:8px;color:#444}',
    '.end{background:#111;color:#fff}.end p{margin-top:12px;color:#ddd}',
    '@media(max-width:700px){.hero .in,ul{grid-template-columns:minmax(0,1fr)}}'
  ].join('');

  var ART = '<svg viewBox="0 0 480 360" aria-hidden="true">' +
    '<path d="M20 330h440" stroke="#111" stroke-width="3"/>' +
    '<path fill="#fff" d="M40 250h100v80H40z"/><path fill="#b9b9b4" d="M110 250h30v80h-30z"/>' +
    '<path fill="#fff" d="M150 190h100v140H150z"/><path fill="#b9b9b4" d="M220 190h30v140h-30z"/>' +
    '<path fill="#fff" d="M260 130h100v200H260z"/><path fill="#b9b9b4" d="M330 130h30v200h-30z"/>' +
    '<path fill="var(--c)" d="M370 40h90v290h-90z"/><path fill="#111" opacity=".16" d="M432 40h28v290h-28z"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
  }

  function start() {
    if (document.getElementById('lifta-root')) return;
    var slot = document.getElementById('lifta-main');
    var home = /^\/(index)?$/.test(location.pathname);
    var preview = /[?&]lifta=1(&|$)/.test(location.search);
    if (!slot && !(home && preview)) return;

    var root = document.createElement('div');
    root.id = 'lifta-root';
    root.style.setProperty('--c', SET.color);
    var box = root.attachShadow({ mode: 'open' });
    box.innerHTML = '<style>' + CSS + '</style><div class="page">' +
      '<section class="hero"><div class="in"><div><h1>' + esc(SET.title) + '</h1><p>' + esc(SET.text) +
      '</p><button type="button">' + esc(SET.button) + '</button></div>' + ART + '</div></section>' +
      '<section class="list"><div class="in"><h2>' + esc(SET.listTitle) + '</h2><ul>' +
      SET.list.map(function (x) { return '<li><h3>' + esc(x.name) + '</h3><p>' + esc(x.text) + '</p></li>'; }).join('') +
      '</ul></div></section><section class="end"><div class="in"><h2>' + esc(SET.endTitle) + '</h2><p>' +
      esc(SET.endText) + '</p></div></section></div>';
    box.querySelector('button').onclick = function () {
      box.querySelector('.list').scrollIntoView({ behavior: 'smooth' });
    };

    if (slot) return void slot.appendChild(root);
    var main = document.querySelector('main');
    (main || document.body).insertBefore(root, (main || document.body).firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
