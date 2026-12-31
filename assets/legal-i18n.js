/* ==========================================================================
   Lemon Tree (레몬트리) 법무 페이지 — KO | EN 전환 (assets/legal-i18n.js)
   - 한국어 원문은 HTML에 그대로 두고, data-en / data-en-html / data-en-aria /
     data-en-alt 속성에 담긴 영문으로 화면을 바꿔 끼웁니다.
   - 기본 표시 언어는 메인 홈페이지의 언어 저장값(localStorage 'lt_lang')을 따릅니다.
       ko → 한국어 원문 / 그 밖의 8개 외국어(en·ja·zh·fr·es·pt·id·vi) → English(EN)
     저장값이 없으면 assets/i18n.js 와 같은 방식으로 navigator.language 를 감지합니다.
   - 헤더의 KO | EN 버튼으로 직접 고른 값은 법무 페이지에서만 유지되도록
     localStorage 'lt_legal_view' 에 {view, base} 로 저장합니다. base 는 그 때의
     lt_lang 값이며, 메인 홈페이지 언어(lt_lang)가 바뀌면 저장된 선택은 버리고
     다시 lt_lang 기준으로 판단합니다. (홈페이지의 lt_lang 자체는 건드리지 않음)
   ========================================================================== */
(function () {
  'use strict';

  var STORE_KEY = 'lt_lang';        /* 메인 홈페이지 assets/i18n.js 와 같은 저장 키 */
  var PREF_KEY = 'lt_legal_view';   /* 법무 페이지에서 직접 고른 KO/EN */
  var LANGS = ['ko', 'en', 'ja', 'zh', 'fr', 'es', 'pt', 'id', 'vi'];
  var root = document.documentElement;

  var textEls = [], htmlEls = [], ariaEls = [], altEls = [], metaEls = [], btnEls = [];
  var titleEl = null, titleKo = '', titleEn = '';
  var view = 'ko';
  var inited = false;

  function each(sel, fn) {
    var list = document.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) fn(list[i]);
  }

  /* assets/i18n.js 의 detect() 와 같은 규칙 */
  function detectSiteLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    var nav = '';
    try { nav = String(navigator.language || '').toLowerCase(); } catch (e) {}
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('fr') === 0) return 'fr';
    if (nav.indexOf('es') === 0) return 'es';
    if (nav.indexOf('pt') === 0) return 'pt';
    if (nav.indexOf('id') === 0) return 'id';
    if (nav.indexOf('vi') === 0) return 'vi';
    if (nav.indexOf('en') === 0) return 'en';
    return 'ko';
  }

  function baseLang() {
    try { return localStorage.getItem(STORE_KEY) || ''; } catch (e) { return ''; }
  }

  function readPref() {
    try {
      var raw = localStorage.getItem(PREF_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || (o.view !== 'ko' && o.view !== 'en')) return null;
      return o;
    } catch (e) { return null; }
  }

  function decide() {
    var pref = readPref();
    if (pref) {
      if (pref.base === baseLang()) return pref.view;
      try { localStorage.removeItem(PREF_KEY); } catch (e) {}
    }
    return detectSiteLang() === 'ko' ? 'ko' : 'en';
  }

  function savePref(v) {
    try { localStorage.setItem(PREF_KEY, JSON.stringify({ view: v, base: baseLang() })); } catch (e) {}
  }

  function collect() {
    /* meta·title 은 아래에서 따로 다루므로 텍스트 대상에서 뺀다 */
    each('[data-en]:not(meta):not(title)', function (el) {
      textEls.push({ el: el, en: el.getAttribute('data-en'), ko: el.textContent });
    });
    each('[data-en-html]', function (el) {
      htmlEls.push({ el: el, en: el.getAttribute('data-en-html'), ko: el.innerHTML });
    });
    each('[data-en-aria]', function (el) {
      ariaEls.push({ el: el, en: el.getAttribute('data-en-aria'), ko: el.getAttribute('aria-label') || '' });
    });
    each('[data-en-alt]', function (el) {
      altEls.push({ el: el, en: el.getAttribute('data-en-alt'), ko: el.getAttribute('alt') || '' });
    });
    each('meta[data-en]', function (el) {
      metaEls.push({ el: el, en: el.getAttribute('data-en'), ko: el.getAttribute('content') || '' });
    });
    each('.ll-btn[data-legal-lang]', function (el) { btnEls.push(el); });
    var t = document.querySelector('title[data-en]');
    if (t) { titleEl = t; titleKo = t.textContent; titleEn = t.getAttribute('data-en'); }
  }

  function apply(v) {
    view = (v === 'en') ? 'en' : 'ko';
    var en = view === 'en';
    root.lang = en ? 'en' : 'ko';
    root.setAttribute('data-legal-lang', view);

    var i;
    for (i = 0; i < textEls.length; i++) textEls[i].el.textContent = en ? textEls[i].en : textEls[i].ko;
    for (i = 0; i < htmlEls.length; i++) htmlEls[i].el.innerHTML = en ? htmlEls[i].en : htmlEls[i].ko;
    for (i = 0; i < ariaEls.length; i++) ariaEls[i].el.setAttribute('aria-label', en ? ariaEls[i].en : ariaEls[i].ko);
    for (i = 0; i < altEls.length; i++) altEls[i].el.setAttribute('alt', en ? altEls[i].en : altEls[i].ko);
    for (i = 0; i < metaEls.length; i++) metaEls[i].el.setAttribute('content', en ? metaEls[i].en : metaEls[i].ko);
    if (titleEl) document.title = en ? titleEn : titleKo;

    /* EN 전용(법적 우선 안내) / KO 원문 전용(영문 요약 박스) */
    each('.legal-en-only', function (el) { el.hidden = !en; });
    each('.legal-ko-only', function (el) { el.hidden = en; });

    for (i = 0; i < btnEls.length; i++) {
      var on = btnEls[i].getAttribute('data-legal-lang') === view;
      btnEls[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      btnEls[i].className = 'll-btn' + (on ? ' is-on' : '');
    }
  }

  function bind() {
    for (var i = 0; i < btnEls.length; i++) {
      btnEls[i].addEventListener('click', function () {
        var v = this.getAttribute('data-legal-lang');
        if (v !== 'ko' && v !== 'en') return;
        savePref(v);
        apply(v);
      });
    }
    /* 다른 탭에서 메인 홈페이지 언어를 바꾼 경우를 따라감 */
    window.addEventListener('storage', function (e) {
      if (e.key === STORE_KEY) apply(decide());
    });
  }

  function init() {
    if (inited) return;
    inited = true;
    collect();
    bind();
    apply(decide());
  }

  window.LT_LEGAL_I18N = {
    view: function () { return view; },
    set: function (v) { savePref(v === 'en' ? 'en' : 'ko'); apply(v === 'en' ? 'en' : 'ko'); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
