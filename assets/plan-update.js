(function () {
  'use strict';
  var ID = 'pu-win';
  var SEEN = 'codara-plan-update-v1';
  var UPDATE_FA = '۵ دی ۱۴۰۵';
  var START = new Date('2026-12-26T00:00:00+03:30').getTime();
  var END = new Date('2027-01-25T23:59:59+03:30').getTime();
  var DUR = 15000;

  var GROUPS = [
    {
      plan: 'پلن معمولی',
      items: [
        {
          label: 'هاست رایگان',
          oldHtml: 'یک ماه هاست رایگان<s>؛ سپس با شارژ ماهانه پرداخت می‌شود</s>',
          newHtml: 'یک ماه هاست رایگان'
        },
        {
          label: 'پشتیبانی ماهانه',
          oldHtml: '۱ میلیون تومان (<s>هاست، </s>بروزرسانی‌ها و رفع مشکل)',
          newHtml: '۱ میلیون تومان (بروزرسانی‌ها و رفع مشکل)'
        }
      ]
    },
    {
      plan: 'پلن اختصاصی',
      items: [
        {
          label: 'هاست رایگان',
          oldHtml: 'سه ماه هاست رایگان<s>؛ سپس با شارژ ماهانه پرداخت می‌شود</s>',
          newHtml: 'سه ماه هاست رایگان'
        },
        {
          label: 'تولید محتوا',
          oldHtml: 'تولید محتوای حرفه‌ای <s>برای صفحات و محصولات</s>',
          newHtml: 'تولید محتوای حرفه‌ای <mark>با هوش مصنوعی</mark>'
        },
        {
          label: 'امکانات پیشرفته',
          oldHtml: 'ربات تلگرام/بله، قیمت خودکار محصولات، جایگاه بنر و پنجره تبلیغاتی، <s>تولید محتوای سایت</s> و غیره',
          newHtml: 'ربات تلگرام/بله، قیمت خودکار محصولات، جایگاه بنر و پنجره تبلیغاتی، <mark>هوش مصنوعی تولید محتوای سایت</mark> و غیره'
        },
        {
          label: 'پشتیبانی ماهانه',
          oldHtml: '۱ میلیون تومان (<s>هاست، </s>بروزرسانی‌ها و رفع مشکل)',
          newHtml: '۱ میلیون تومان (بروزرسانی‌ها و رفع مشکل)'
        }
      ]
    }
  ];

  var css = ''
    + '.pu-bar{position:fixed;left:50%;bottom:18px;transform:translate(-50%,18px);z-index:9460;display:flex;align-items:center;gap:8px;width:min(580px,calc(100% - 28px));padding:12px 14px 16px;border-radius:22px;background:linear-gradient(135deg,rgba(255,255,255,.97),rgba(250,249,255,.93));border:1px solid #fff;box-shadow:0 18px 44px rgba(35,20,80,.22),inset 0 0 0 1px rgba(255,255,255,.7);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);opacity:0;transition:opacity .3s ease,transform .35s cubic-bezier(.2,.8,.2,1);direction:rtl;font-family:Vazirmatn,system-ui,-apple-system,sans-serif;color:#08080c;text-align:right;cursor:pointer}'
    + '.pu-bar.on{opacity:1;transform:translate(-50%,0)}'
    + '.pu-open{display:flex;align-items:center;gap:12px;flex:1;min-width:0;border:0;background:none;padding:0;font:inherit;color:inherit;text-align:right;cursor:pointer}'
    + '.pu-open:focus-visible{outline:2px solid #8b00f0;outline-offset:4px;border-radius:14px}'
    + '.pu-ic{flex:none;width:42px;height:42px;border-radius:14px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(225deg,#e8009a,#7a2bff);box-shadow:0 8px 18px rgba(139,0,240,.28)}'
    + '.pu-ic svg{width:21px;height:21px;display:block}'
    + '.pu-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}'
    + '.pu-t{font-size:13.5px;font-weight:800;line-height:1.8;color:#17132b}'
    + '.pu-s{font-size:12px;font-weight:500;line-height:1.8;color:#5d5580}'
    + '.pu-more{color:#2563eb;font-weight:800;font-size:12.5px;white-space:nowrap}'
    + '.pu-bar:hover .pu-more{text-decoration:underline}'
    + '.pu-x{flex:none;align-self:flex-start;width:28px;height:28px;border:0;border-radius:50%;background:#f1eef8;color:#5f5a7c;font:400 16px/1 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    + '.pu-x:hover{background:#e7e2f5;color:#08080c}'
    + '.pu-x:focus-visible{outline:2px solid #8b00f0;outline-offset:2px}'
    + '.pu-prog{position:absolute;left:14px;right:14px;bottom:7px;height:3px;border-radius:3px;background:rgba(139,0,240,.12);overflow:hidden;pointer-events:none}'
    + '.pu-prog i{display:block;height:100%;width:100%;transform-origin:right center;transform:scaleX(var(--p,1));background:linear-gradient(to left,#e8009a,#8b00f0 55%,#22b8ff)}'
    + '.pu-win{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(14,11,32,.52);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);opacity:0;transition:opacity .2s ease;direction:rtl;font-family:Vazirmatn,system-ui,-apple-system,sans-serif;color:#08080c}'
    + '.pu-win.on{opacity:1}'
    + '.pu-card{position:relative;width:100%;max-width:720px;max-height:min(90vh,760px);overflow:auto;overscroll-behavior:contain;background:#fff;border-radius:28px;padding:24px 20px 18px;box-shadow:0 30px 80px rgba(20,10,50,.42);transform:translateY(14px) scale(.97);transition:transform .24s cubic-bezier(.2,.9,.3,1.2)}'
    + '.pu-win.on .pu-card{transform:none}'
    + '.pu-card::before{content:"";position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(to left,#e8009a,#9b00e0 35%,#5b4bff 65%,#22b8ff)}'
    + '.pu-x2{position:absolute;top:14px;left:14px;width:34px;height:34px;border:0;border-radius:50%;background:#f1eef8;color:#5f5a7c;font:400 18px/1 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    + '.pu-x2:hover{background:#e7e2f5;color:#08080c}'
    + '.pu-x2:focus-visible{outline:2px solid #8b00f0;outline-offset:2px}'
    + '.pu-h{font-family:"Baloo Bhaijaan 2",Vazirmatn,sans-serif;font-size:19px;font-weight:800;line-height:1.6;margin:0 0 5px;padding-left:40px}'
    + '.pu-date{display:inline-flex;align-items:center;gap:6px;padding:0 12px;border-radius:20px;background:#f1eef8;color:#5d5580;font-size:11.5px;font-weight:700;line-height:1.9;margin-bottom:5px}'
    + '.pu-lead{font-size:12.5px;line-height:1.9;color:#3d3957;margin:0}'
    + '.pu-group{margin-top:9px}'
    + '.pu-plan{display:flex;align-items:center;gap:8px;font-family:"Baloo Bhaijaan 2",Vazirmatn,sans-serif;font-size:15px;font-weight:800;line-height:1.6;margin:0 0 1px}'
    + '.pu-plan i{width:18px;height:2px;border-radius:2px;background:linear-gradient(to left,#e8009a,#8b00f0,#22b8ff);flex:none}'
    + '.pu-item{padding:7px 0;border-bottom:1px solid #ece9f4}'
    + '.pu-item:last-child{border-bottom:0;padding-bottom:1px}'
    + '.pu-lbl{font-size:11.5px;font-weight:800;color:#1d1838;line-height:1.8;margin-bottom:3px}'
    + '.pu-pair{display:grid;grid-template-columns:minmax(0,1fr) 20px minmax(0,1fr);gap:8px;align-items:stretch}'
    + '.pu-old,.pu-new{border-radius:13px;padding:6px 9px;font-size:11.5px;line-height:1.8;min-width:0}'
    + '.pu-old{background:#f6f5fa;color:#6a6585;border:1px solid #ece9f4}'
    + '.pu-new{background:linear-gradient(135deg,rgba(37,99,235,.07),rgba(139,0,240,.07));color:#1d1838;font-weight:600;border:1px solid rgba(37,99,235,.22)}'
    + '.pu-tag{display:inline-block;font-size:10px;font-weight:800;line-height:1.8;padding:0 7px;border-radius:9px;margin-left:5px;vertical-align:1px}'
    + '.pu-old .pu-tag{background:#e9e7f2;color:#5d5580}'
    + '.pu-new .pu-tag{background:#2563eb;color:#fff}'
    + '.pu-old s{text-decoration:line-through;text-decoration-color:#c81e4a;color:#a39db8}'
    + '.pu-new mark{background:rgba(37,99,235,.14);color:#1d4ed8;border-radius:4px;padding:0 2px}'
    + '.pu-arrow{display:flex;align-items:center;justify-content:center;color:#8b00f0}'
    + '.pu-arrow svg{width:16px;height:16px;display:block}'
    + '.pu-foot{display:flex;justify-content:center;margin-top:12px}'
    + '.pu-ok{appearance:none;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:14px;line-height:1.6;color:#fff;padding:9px 36px;border-radius:40px;background:linear-gradient(to left,#e8009a,#8b00f0 60%,#5b4bff);box-shadow:0 10px 26px rgba(139,0,240,.32)}'
    + '.pu-ok:hover{filter:brightness(1.06)}'
    + '.pu-ok:focus-visible{outline:2px solid #8b00f0;outline-offset:3px}'
    + '@media (max-width:700px){'
    + '.pu-bar{bottom:86px;padding:11px 12px 15px;border-radius:20px}'
    + '.pu-open{gap:10px}'
    + '.pu-ic{width:38px;height:38px;border-radius:12px}'
    + '.pu-ic svg{width:19px;height:19px}'
    + '.pu-t{font-size:12.5px}'
    + '.pu-s{font-size:11px}'
    + '.pu-more{font-size:11.5px}'
    + '.pu-card{padding:24px 14px 18px;border-radius:24px;max-height:88vh}'
    + '.pu-h{font-size:18px}'
    + '.pu-lead{font-size:12.5px}'
    + '.pu-old,.pu-new{font-size:12px}'
    + '.pu-pair{grid-template-columns:1fr;gap:6px}'
    + '.pu-arrow{display:none}'
    + '}'
    + '@media (prefers-reduced-motion:reduce){.pu-bar,.pu-win,.pu-card{transition:none}}';

  function ensureStyle() {
    if (document.getElementById('pu-style')) return;
    var style = document.createElement('style');
    style.id = 'pu-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function inWindow() {
    var now = Date.now();
    return now >= START && now <= END;
  }

  function wasSeen() {
    try { return sessionStorage.getItem(SEEN) === '1'; } catch (e) { return false; }
  }

  function markSeen() {
    try { sessionStorage.setItem(SEEN, '1'); } catch (e) {}
  }

  function openModal() {
    if (document.getElementById(ID)) return;
    ensureStyle();
    var prev = document.activeElement;
    var wrap = document.createElement('div');
    wrap.id = ID;
    wrap.className = 'pu-win';
    var groups = GROUPS.map(function (g) {
      var items = g.items.map(function (it) {
        return '<div class="pu-item"><div class="pu-lbl">' + it.label + '</div>'
          + '<div class="pu-pair">'
          + '<div class="pu-old"><span class="pu-tag">قبلی</span><span>' + it.oldHtml + '</span></div>'
          + '<span class="pu-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg></span>'
          + '<div class="pu-new"><span class="pu-tag">جدید</span><span>' + it.newHtml + '</span></div>'
          + '</div></div>';
      }).join('');
      return '<div class="pu-group"><h3 class="pu-plan"><i></i>' + g.plan + '</h3>' + items + '</div>';
    }).join('');
    wrap.innerHTML = '<div class="pu-card" role="dialog" aria-modal="true" aria-labelledby="pu-title">'
      + '<button class="pu-x2" type="button" aria-label="بستن">×</button>'
      + '<h2 class="pu-h" id="pu-title">تغییرات پلن‌های وردپرسی کدآرا</h2>'
      + '<span class="pu-date">' + UPDATE_FA + '</span>'
      + '<p class="pu-lead">آخرین تغییرات روی پلن‌های معمولی و اختصاصی اعمال شد. بخش‌های حذف‌شده و اضافه‌شده را در مقایسه ببینید:</p>'
      + groups
      + '<div class="pu-foot"><button class="pu-ok" type="button">باشه</button></div>'
      + '</div>';
    document.body.appendChild(wrap);
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { wrap.classList.add('on'); });
    var okBtn = wrap.querySelector('.pu-ok');
    var xBtn = wrap.querySelector('.pu-x2');
    setTimeout(function () {
      try { okBtn.focus({ preventScroll: true }); } catch (e) { okBtn.focus(); }
    }, 60);
    function close() {
      wrap.classList.remove('on');
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 220);
      if (prev && prev.focus) { try { prev.focus({ preventScroll: true }); } catch (e) { prev.focus(); } }
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    okBtn.addEventListener('click', close);
    xBtn.addEventListener('click', close);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.addEventListener('keydown', onKey);
  }

  function hideBar(bar) {
    if (!bar || bar.getAttribute('data-off')) return;
    bar.setAttribute('data-off', '1');
    markSeen();
    if (bar._stop) bar._stop();
    bar.classList.remove('on');
    setTimeout(function () { if (bar.parentNode) bar.parentNode.removeChild(bar); }, 340);
  }

  function showBar() {
    if (!inWindow() || wasSeen() || document.querySelector('.pu-bar')) return;
    ensureStyle();
    var bar = document.createElement('div');
    bar.className = 'pu-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'اطلاع‌رسانی تغییرات پلن‌ها');
    bar.innerHTML = '<button class="pu-open" type="button" aria-haspopup="dialog">'
      + '<span class="pu-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v2M5.6 5.6l1.4 1.4M3 12h2M18.4 5.6L17 7M21 12h-2"></path><path d="M8 16v-5a4 4 0 0 1 8 0v5l1.5 2h-11z"></path><path d="M10 20a2 2 0 0 0 4 0"></path></svg></span>'
      + '<span class="pu-txt">'
      + '<span class="pu-t">پلن‌های وردپرسی کدآرا در ' + UPDATE_FA + ' به‌روز شد</span>'
      + '<span class="pu-s">تغییرات پلن معمولی و اختصاصی را ببینید · <b class="pu-more">جزئیات بیشتر</b></span>'
      + '</span>'
      + '</button>'
      + '<button class="pu-x" type="button" aria-label="بستن">×</button>'
      + '<span class="pu-prog" aria-hidden="true"><i></i></span>';
    document.body.appendChild(bar);
    requestAnimationFrame(function () { bar.classList.add('on'); });

    var prog = bar.querySelector('.pu-prog i');
    var t0 = 0, acc = 0, raf = 0, running = false, done = false;
    function frame(now) {
      if (!running) return;
      var el = acc + (now - t0);
      var p = 1 - el / DUR;
      if (p <= 0) {
        prog.style.setProperty('--p', '0');
        done = true;
        hideBar(bar);
        return;
      }
      prog.style.setProperty('--p', p.toFixed(3));
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running || done) return;
      running = true;
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function pause() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
      acc += performance.now() - t0;
    }
    bar._stop = function () { done = true; running = false; cancelAnimationFrame(raf); };
    start();

    bar.addEventListener('pointerenter', pause);
    bar.addEventListener('pointerleave', start);
    bar.addEventListener('focusin', pause);
    bar.addEventListener('focusout', function (e) { if (!bar.contains(e.relatedTarget)) start(); });
    bar.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('.pu-x')) {
        e.stopPropagation();
        hideBar(bar);
        return;
      }
      hideBar(bar);
      openModal();
    });
  }

  function schedule() {
    if (!inWindow() || wasSeen() || document.querySelector('.pu-bar')) return;
    var notice = document.getElementById('ca-notice');
    if (notice) {
      var mo = new MutationObserver(function () {
        if (!document.getElementById('ca-notice')) { mo.disconnect(); showBar(); }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    } else {
      showBar();
    }
  }

  function init() { setTimeout(schedule, 850); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
