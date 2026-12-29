(function () {
  'use strict';
  var ID = 'dn-win';
  var HOSTS = /^(www\.)?(lidiagold\.ir|rakhshagold\.ir|karizaksaffron\.ir)$/i;
  var css = ''
    + '.dn-win{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(14,11,32,.5);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);opacity:0;transition:opacity .2s ease;direction:rtl;font-family:Vazirmatn,system-ui,-apple-system,sans-serif;color:#08080c}'
    + '.dn-win.on{opacity:1}'
    + '.dn-card{position:relative;width:100%;max-width:430px;background:#fff;border-radius:28px;padding:34px 26px 24px;text-align:center;box-shadow:0 30px 80px rgba(20,10,50,.4);overflow:hidden;transform:translateY(14px) scale(.97);transition:transform .24s cubic-bezier(.2,.9,.3,1.2)}'
    + '.dn-win.on .dn-card{transform:none}'
    + '.dn-card::before{content:"";position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(to left,#e8009a,#9b00e0 35%,#5b4bff 65%,#22b8ff)}'
    + '.dn-x{position:absolute;top:14px;left:14px;width:34px;height:34px;border:0;border-radius:50%;background:#f1eef8;color:#5f5a7c;font:400 18px/1 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    + '.dn-x:hover{background:#e7e2f5;color:#08080c}'
    + '.dn-ic{width:54px;height:54px;margin:0 auto 14px;border-radius:18px;display:flex;align-items:center;justify-content:center;background:linear-gradient(225deg,#e8009a,#7a2bff);color:#fff;box-shadow:0 10px 24px rgba(139,0,240,.3)}'
    + '.dn-ic svg{width:27px;height:27px;display:block}'
    + '.dn-title{font-family:"Baloo Bhaijaan 2",Vazirmatn,sans-serif;font-size:20px;font-weight:800;line-height:1.6;margin:0}'
    + '.dn-host{font-family:"JetBrains Mono",Vazirmatn,monospace;font-size:11.5px;font-weight:700;color:#7a7496;direction:ltr;margin-top:2px}'
    + '.dn-text{font-size:14.5px;font-weight:500;line-height:2.05;margin:10px 0 0;color:#33304a}'
    + '.dn-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:20px}'
    + '.dn-go{appearance:none;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:14.5px;line-height:1.6;color:#fff;padding:10px 30px;border-radius:40px;background:linear-gradient(to left,#e8009a,#8b00f0 60%,#5b4bff);box-shadow:0 10px 26px rgba(139,0,240,.32)}'
    + '.dn-go:hover{filter:brightness(1.06)}'
    + '.dn-close{appearance:none;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:14px;line-height:1.6;color:#33304a;padding:10px 24px;border-radius:40px;background:#f1eef8}'
    + '.dn-close:hover{background:#e7e2f5;color:#08080c}'
    + '.dn-go:focus-visible,.dn-close:focus-visible,.dn-x:focus-visible{outline:2px solid #8b00f0;outline-offset:3px}'
    + '@media (max-width:400px){.dn-card{padding:30px 18px 20px;border-radius:24px}.dn-title{font-size:18px}.dn-text{font-size:13.5px}.dn-go{padding:10px 24px;font-size:14px}}'
    + '@media (prefers-reduced-motion:reduce){.dn-win,.dn-card{transition:none}}';

  function ensureStyle() {
    if (document.getElementById('dn-style')) return;
    var style = document.createElement('style');
    style.id = 'dn-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function open(url) {
    if (document.getElementById(ID)) return;
    ensureStyle();
    var host = '';
    try { host = new URL(url).hostname.replace(/^www\./i, ''); } catch (e) {}
    var prev = document.activeElement;
    var wrap = document.createElement('div');
    wrap.id = ID;
    wrap.className = 'dn-win';
    wrap.innerHTML = '<div class="dn-card" role="dialog" aria-modal="true" aria-labelledby="dn-title">'
      + '<button class="dn-x" type="button" aria-label="بستن">×</button>'
      + '<div class="dn-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 8h.01M11 12h1v4h1"></path></svg></div>'
      + '<h2 class="dn-title" id="dn-title">سایت نمایشی (نمونه‌کار)</h2>'
      + (host ? '<div class="dn-host">' + host.replace(/[^a-z0-9.\-]/gi, '') + '</div>' : '')
      + '<p class="dn-text">این سایت‌ها فعالیت واقعی ندارند و فقط برای نمونه‌کار ساخته شده‌اند. ممکن است در ساعات مختلف شبانه‌روز در دسترس نباشند؛ اگر سایت باز نشد، چند دقیقه یا چند ساعت بعد دوباره سر بزنید.</p>'
      + '<div class="dn-actions"><button class="dn-go" type="button">مشاهدهٔ سایت</button><button class="dn-close" type="button">بستن</button></div>'
      + '</div>';
    document.body.appendChild(wrap);
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { wrap.classList.add('on'); });
    var go = wrap.querySelector('.dn-go');
    var closeBtn = wrap.querySelector('.dn-close');
    var xBtn = wrap.querySelector('.dn-x');
    setTimeout(function () {
      try { go.focus({ preventScroll: true }); } catch (e) { go.focus(); }
    }, 60);
    function close() {
      wrap.classList.remove('on');
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 220);
      if (prev && prev.focus) { try { prev.focus({ preventScroll: true }); } catch (e) { prev.focus(); } }
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    go.addEventListener('click', function () {
      var w = null;
      try { w = window.open(url, '_blank', 'noopener'); } catch (e) {}
      if (w) { try { w.opener = null; } catch (e) {} }
      close();
    });
    closeBtn.addEventListener('click', close);
    xBtn.addEventListener('click', close);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.addEventListener('keydown', onKey);
  }

  function isDemo(a) {
    if (!a || !a.href) return false;
    var u;
    try { u = new URL(a.href, location.href); } catch (e) { return false; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    return HOSTS.test(u.hostname);
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!isDemo(a)) return;
    e.preventDefault();
    open(a.href);
  });
})();
