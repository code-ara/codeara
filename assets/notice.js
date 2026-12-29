(function () {
  'use strict';
  var KEY = 'codara-notice-v1';
  var seen = false;
  try { seen = !!sessionStorage.getItem(KEY); } catch (e) {}

  var css = ''
    + '.ca-notice{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(14,11,32,.5);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);opacity:0;transition:opacity .2s ease;direction:rtl;font-family:Vazirmatn,system-ui,-apple-system,sans-serif}'
    + '.ca-notice.on{opacity:1}'
    + '.ca-notice-card{position:relative;width:100%;max-width:400px;background:#fff;color:#08080c;border-radius:28px;padding:36px 26px 26px;text-align:center;box-shadow:0 30px 80px rgba(20,10,50,.4);overflow:hidden;transform:translateY(14px) scale(.97);transition:transform .24s cubic-bezier(.2,.9,.3,1.2)}'
    + '.ca-notice.on .ca-notice-card{transform:none}'
    + '.ca-notice-card::before{content:"";position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(to left,#e8009a,#9b00e0 35%,#5b4bff 65%,#22b8ff)}'
    + '.ca-notice-x{position:absolute;top:14px;left:14px;width:34px;height:34px;border:0;border-radius:50%;background:#f1eef8;color:#5f5a7c;font:400 18px/1 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    + '.ca-notice-x:hover{background:#e7e2f5;color:#08080c}'
    + '.ca-notice-ic{width:56px;height:56px;margin:0 auto 16px;border-radius:18px;display:flex;align-items:center;justify-content:center;background:linear-gradient(225deg,#e8009a,#7a2bff);color:#fff;box-shadow:0 10px 24px rgba(139,0,240,.3)}'
    + '.ca-notice-ic svg{width:28px;height:28px;display:block}'
    + '.ca-notice-text{font-size:17px;font-weight:700;line-height:2;margin:0 0 20px;color:#17132b}'
    + '.ca-notice-ok{appearance:none;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:15px;line-height:1.6;color:#fff;padding:10px 42px;border-radius:40px;background:linear-gradient(to left,#e8009a,#8b00f0 60%,#5b4bff);box-shadow:0 10px 26px rgba(139,0,240,.32)}'
    + '.ca-notice-ok:hover{filter:brightness(1.06)}'
    + '.ca-notice-ok:focus-visible,.ca-notice-x:focus-visible{outline:2px solid #8b00f0;outline-offset:3px}'
    + '@media (max-width:400px){.ca-notice-card{padding:30px 18px 22px;border-radius:24px}.ca-notice-text{font-size:15.5px}.ca-notice-ok{padding:10px 34px;font-size:14px}}'
    + '@media (prefers-reduced-motion:reduce){.ca-notice,.ca-notice-card{transition:none}}';

  function show() {
    if (document.getElementById('ca-notice')) return;
    var style = document.createElement('style');
    style.id = 'ca-notice-style';
    style.textContent = css;
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.id = 'ca-notice';
    wrap.className = 'ca-notice';
    wrap.innerHTML = '<div class="ca-notice-card" role="dialog" aria-modal="true" aria-labelledby="ca-notice-text">'
      + '<button class="ca-notice-x" type="button" aria-label="بستن">×</button>'
      + '<div class="ca-notice-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"></circle><path d="M12 9v4l2.5 2M9 2h6"></path></svg></div>'
      + '<p class="ca-notice-text" id="ca-notice-text">وب‌سایت ما در حال تکمیل می‌باشد، باز هم سر بزنید.</p>'
      + '<button class="ca-notice-ok" type="button">باشه</button>'
      + '</div>';
    document.body.appendChild(wrap);
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}

    var prev = document.activeElement;
    var okBtn = wrap.querySelector('.ca-notice-ok');
    var xBtn = wrap.querySelector('.ca-notice-x');
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { wrap.classList.add('on'); });
    setTimeout(function () {
      try { okBtn.focus({ preventScroll: true }); } catch (e) { okBtn.focus(); }
    }, 60);

    function close() {
      wrap.classList.remove('on');
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); if (style.parentNode) style.parentNode.removeChild(style); }, 220);
      if (prev && prev.focus) { try { prev.focus({ preventScroll: true }); } catch (e) { prev.focus(); } }
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    xBtn.addEventListener('click', close);
    okBtn.addEventListener('click', close);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.addEventListener('keydown', onKey);
  }

  // Page navigation: a slim top loading bar on internal links and prefetch on intent.
  function nav() {
    var barCss = '.ca-load{position:fixed;top:0;left:0;right:0;height:3px;z-index:10000;pointer-events:none;opacity:0;transition:opacity .2s ease}'
      + '.ca-load:before{content:"";display:block;height:100%;width:100%;transform-origin:right center;transform:scaleX(var(--p,0));background:linear-gradient(to left,#e8009a,#9b00e0 35%,#5b4bff 65%,#22b8ff);box-shadow:0 0 10px rgba(139,0,240,.45)}'
      + '.ca-load.on{opacity:1}'
      + '.ca-load.go:before{transform:scaleX(1)}';
    var style = document.createElement('style');
    style.textContent = barCss;
    document.head.appendChild(style);
    var bar = document.createElement('div');
    bar.className = 'ca-load';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    window.addEventListener('pageshow', function () {
      bar.classList.remove('on', 'go');
      bar.style.setProperty('--p', '0');
    });
    var done = {};
    function prefetch(href) {
      try {
        var u = new URL(href, location.href);
        if (u.origin !== location.origin || u.pathname === location.pathname || done[u.href]) return;
        done[u.href] = 1;
        var l = document.createElement('link');
        l.rel = 'prefetch';
        l.href = u.href;
        document.head.appendChild(l);
      } catch (e) {}
    }
    function linkOf(e) {
      return e.target && e.target.closest ? e.target.closest('a[href]') : null;
    }
    document.addEventListener('pointerover', function (e) { var a = linkOf(e); if (a) prefetch(a.getAttribute('href')); }, { passive: true });
    document.addEventListener('touchstart', function (e) { var a = linkOf(e); if (a) prefetch(a.getAttribute('href')); }, { passive: true });
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = linkOf(e);
      if (!a || a.target || a.hasAttribute('download')) return;
      var raw = a.getAttribute('href');
      if (!raw || raw.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(raw)) return;
      var u;
      try { u = new URL(raw, location.href); } catch (err) { return; }
      if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname && u.search === location.search) {
        if (u.hash) return;
        e.preventDefault();
        return;
      }
      bar.classList.add('on');
      bar.style.setProperty('--p', '.06');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { bar.classList.add('go'); });
      });
    });
    setTimeout(function () {
      ['/work', '/work/websites/wordpress', '/about', '/contact'].forEach(prefetch);
    }, 2000);
  }

  if (!seen) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { setTimeout(show, 450); });
    } else {
      setTimeout(show, 450);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', nav);
  } else {
    nav();
  }
})();
