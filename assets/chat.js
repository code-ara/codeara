(function () {
  'use strict';
  if (window.__caChatLoaded) return;
  window.__caChatLoaded = true;

  var WA = 'https://wa.me/MostafaCodeara';
  var TG = 'https://t.me/MostafaCodeara';
  var IG = 'https://instagram.com/MostafaCodeara';
  var HKEY = 'codara-chats-v1';
  var OKEY = 'codara-chat-open';
  var OLDKEY = 'codara-chat-v1';
  var WELCOME = 'سلام! من دستیار کدآرا هستم. درباره‌ی خدمات، تعرفه‌ها، پلن درصدی یا نمونه‌کارها بپرسید تا مسیر درست را نشانتان بدهم.';
  var STARTER = [
    'قیمت ساخت فروشگاه وردپرسی چقدر است؟',
    'پلن درصدی چطور کار می‌کند؟',
    'چه نوع سایت‌هایی می‌سازید؟',
    'چطور پروژه را شروع کنم؟'
  ];
  var RETRY = 'تلاش دوباره';
  var MIND = [
    'قیمت ساخت فروشگاه وردپرسی چقدر است؟',
    'پلن درصدی چطور کار می‌کند؟',
    'چه نوع سایت‌هایی می‌سازید؟',
    'چطور پروژه را شروع کنم؟'
  ];
  var MAX_ATTACH = 3;
  var MAX_CHATS = 20;
  var MAX_MSGS = 40;

  var css = [
    '.cac-root{position:fixed;left:22px;bottom:22px;z-index:9400;direction:rtl;font-family:Vazirmatn,system-ui,-apple-system,sans-serif;color:#08080c;font-size:13px;line-height:1.9;text-align:right}',
    '.cac-root *{box-sizing:border-box}',
    '.cac-fab{display:flex;align-items:center;justify-content:center;width:54px;height:54px;padding:0;border:0;border-radius:50%;cursor:pointer;color:#fff;background:linear-gradient(to left,#e8009a,#8b00f0 58%,#5b4bff);box-shadow:0 12px 30px rgba(120,30,200,.34),0 3px 10px rgba(0,0,0,.12);transition:transform .38s cubic-bezier(.2,.8,.2,1),opacity .3s ease,filter .2s ease}',
    '.cac-fab:hover{filter:brightness(1.07)}',
    '.cac-fab:active{transform:scale(.93)}',
    '.cac-fab svg{width:27px;height:27px;display:block;flex:0 0 auto}',
    '.cac-hint{position:absolute;left:0;bottom:calc(100% + 12px);display:inline-flex;align-items:center;gap:7px;width:max-content;max-width:min(280px,calc(100vw - 28px));padding:9px 12px 9px 12px;border:1px solid rgba(139,0,240,.16);border-radius:18px 18px 18px 6px;background:rgba(255,255,255,.94);color:#17132b;font:700 12.5px/1.8 Vazirmatn,system-ui,sans-serif;text-align:right;cursor:pointer;box-shadow:0 12px 30px rgba(40,20,90,.16),0 3px 8px rgba(40,20,90,.08);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:transform .38s cubic-bezier(.2,.8,.2,1),opacity .3s ease,border-color .18s ease;animation:cac-hint-in .45s .9s both}',
    '.cac-hint:hover{border-color:rgba(139,0,240,.36)}',
    '.cac-hint-t{transition:opacity .25s ease}',
    '.cac-hint-t.swap{opacity:0}',
    '@keyframes cac-hint-in{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:none}}',
    '.cac-root.hinted .cac-hint{animation-delay:0s}',
    '.cac-root.on .cac-hint{opacity:0;transform:translateY(6px) scale(.92);pointer-events:none;animation:none}',
    '.cac-root.on .cac-fab{transform:scale(.2) rotate(-90deg);opacity:0;pointer-events:none}',
    '.cac-root.ca-hide .cac-fab{transform:translateX(-170%);opacity:0;pointer-events:none}',
    '.cac-root.ca-hide .cac-hint{animation:none;transform:translateX(-150%);opacity:0;pointer-events:none}',
    '.cac-fab:focus-visible,.cac-x:focus-visible,.cac-hbtn:focus-visible,.cac-send:focus-visible,.cac-chip:focus-visible,.cac-root a:focus-visible,.cac-attach-btn:focus-visible,.cac-hi-main:focus-visible,.cac-hi-x:focus-visible{outline:2px solid #8b00f0;outline-offset:2px}',
    '.cac-panel{position:absolute;left:0;bottom:0;width:372px;max-width:calc(100vw - 28px);height:min(560px,calc(100dvh - 124px));display:flex;flex-direction:column;background:#fff;border-radius:26px;overflow:hidden;border:1px solid rgba(139,0,240,.14);box-shadow:0 28px 80px rgba(24,12,60,.3),0 6px 18px rgba(24,12,60,.12);transform-origin:0 100%;transform:translateY(10px) scale(.1);opacity:0;visibility:hidden;pointer-events:none;transition:transform .26s cubic-bezier(.5,0,.75,.4),opacity .18s ease .06s,visibility 0s linear .3s;will-change:transform,opacity}',
    '.cac-root.on .cac-panel{transform:none;opacity:1;visibility:visible;pointer-events:auto;transition:transform .46s cubic-bezier(.2,.9,.25,1.06),opacity .16s ease,visibility 0s}',
    '.cac-head{position:relative;display:flex;align-items:center;gap:9px;padding:14px 14px 15px 16px;background:#17132b;color:#fff;flex:0 0 auto}',
    '.cac-head:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(to left,#e8009a,#8b00f0 45%,#22b8ff)}',
    '.cac-ava{width:38px;height:38px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:linear-gradient(to left,#e8009a,#8b00f0 60%,#5b4bff);flex:0 0 auto;box-shadow:0 6px 16px rgba(139,0,240,.35)}',
    '.cac-ava svg{width:20px;height:20px;display:block}',
    '.cac-ttl{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:1px}',
    '.cac-ttl b{font:800 15px/1.5 "Baloo Bhaijaan 2",Vazirmatn,sans-serif}',
    '.cac-ttl span{font-size:11.5px;line-height:1.5;color:#c9c3e6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cac-x,.cac-hbtn{flex:0 0 auto;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .18s ease,transform .15s ease}',
    '.cac-x:hover,.cac-hbtn:hover{background:rgba(255,255,255,.22)}',
    '.cac-x:active,.cac-hbtn:active{transform:scale(.9)}',
    '.cac-x svg,.cac-hbtn svg{width:16px;height:16px;display:block}',
    '.cac-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 14px 8px;display:flex;flex-direction:column;gap:9px;background:#f7f6fc}',
    '.cac-body.enter{animation:cac-body-in .24s ease both}',
    '@keyframes cac-body-in{from{opacity:0}to{opacity:1}}',
    '.cac-msg{max-width:90%;padding:10px 13px;border-radius:18px;white-space:pre-line;overflow-wrap:anywhere;font-size:13px;line-height:1.95}',
    '.cac-msg.a{align-self:flex-end;background:#fff;color:#17132b;border:1px solid #e8e3f7;border-bottom-left-radius:6px;box-shadow:0 2px 8px rgba(30,20,70,.05)}',
    '.cac-msg.u{align-self:flex-start;background:#17132b;color:#fff;border-bottom-right-radius:6px}',
    '.cac-msg.in{animation:cac-msg-in .28s cubic-bezier(.2,.8,.2,1) both}',
    '@keyframes cac-msg-in{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}',
    '.cac-msg a{color:#7a2bff;font-weight:700;text-decoration:underline;text-underline-offset:3px;unicode-bidi:isolate}',
    '.cac-msg.u a{color:#8fd8ff}',
    '.cac-msg a.cac-ict{display:inline-flex;align-items:center;gap:4px;text-decoration:none;border-bottom:1.5px solid currentColor;white-space:nowrap;vertical-align:baseline;line-height:1.6}',
    '.cac-msg a.cac-ict svg{width:14px;height:14px;display:block;flex:0 0 auto}',
    '.cac-msg a.cac-ict.wa{color:#12a150}',
    '.cac-msg a.cac-ict.tg{color:#1789c4}',
    '.cac-msg a.cac-ict.ig{color:#c8378f}',
    '.cac-p{white-space:pre-line}',
    '.cac-p + .cac-p,.cac-p + .cac-list,.cac-list + .cac-p,.cac-list + .cac-list{margin-top:5px}',
    '.cac-list{display:flex;flex-direction:column;gap:3px}',
    '.cac-li{position:relative;padding-right:15px;line-height:1.95}',
    '.cac-li:before{content:"";position:absolute;right:3px;top:.82em;width:5px;height:5px;border-radius:50%;background:linear-gradient(45deg,#e8009a,#8b00f0)}',
    '.cac-chips{align-self:flex-end;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:7px;max-width:100%;padding:1px 0 4px;animation:cac-fade .26s ease both}',
    '.cac-chip{appearance:none;border:1px solid #d9d2f5;background:#fff;color:#3b2a86;font:600 12px/1.5 Vazirmatn,system-ui,sans-serif;padding:7px 12px;border-radius:30px;cursor:pointer;text-align:right;transition:border-color .16s ease,background .16s ease,transform .12s ease}',
    '.cac-chip:hover{border-color:#a98bf5;background:#f4f0ff}',
    '.cac-chip:active{transform:scale(.96)}',
    '.cac-typing{align-self:flex-end;display:inline-flex;gap:5px;align-items:center;padding:13px 15px;background:#fff;border:1px solid #e8e3f7;border-radius:18px;border-bottom-left-radius:6px;animation:cac-fade .26s ease both}',
    '.cac-typing i{width:6px;height:6px;border-radius:50%;background:#8b7bd8;animation:cac-dot 1s infinite ease-in-out}',
    '.cac-typing i:nth-child(2){animation-delay:.15s}',
    '.cac-typing i:nth-child(3){animation-delay:.3s}',
    '@keyframes cac-dot{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}',
    '@keyframes cac-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '.cac-form{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid #ece8f8;background:#fff}',
    '.cac-input{flex:1 1 auto;min-width:0;height:42px;border:1px solid #ddd6f2;border-radius:24px;padding:0 16px;font:500 13px/1.5 Vazirmatn,system-ui,sans-serif;color:#17132b;background:#faf9fe;outline:none;transition:border-color .18s ease,background .18s ease,box-shadow .18s ease}',
    '.cac-input::placeholder{color:#8a84a8}',
    '.cac-input:focus{border-color:#a98bf5;background:#fff;box-shadow:0 0 0 3px rgba(139,0,240,.1)}',
    '.cac-send{flex:0 0 auto;width:42px;height:42px;border:0;border-radius:50%;background:linear-gradient(to left,#e8009a,#8b00f0 60%,#5b4bff);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 16px rgba(139,0,240,.3);transition:transform .15s ease,filter .18s ease,opacity .2s ease}',
    '.cac-send:hover{filter:brightness(1.08)}',
    '.cac-send:active{transform:scale(.93)}',
    '.cac-send:disabled{opacity:.5;cursor:default;filter:none;transform:none}',
    '.cac-send svg{width:18px;height:18px;display:block}',
    '.cac-attach{flex:0 0 auto;display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 6px;background:#fff;border-top:1px solid #ece8f8}',
    '.cac-attach[hidden]{display:none}',
    '.cac-attach + .cac-form{border-top:0;padding-top:6px}',
    '.cac-th{position:relative;width:54px;height:54px;border-radius:12px;overflow:hidden;border:1px solid #ddd6f2;background:#f4f2fb}',
    '.cac-th img{width:100%;height:100%;object-fit:cover;display:block}',
    '.cac-th-x{position:absolute;top:2px;left:2px;width:19px;height:19px;border:0;border-radius:50%;background:rgba(23,19,43,.82);color:#fff;font:400 13px/1 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.cac-attach-btn{flex:0 0 auto;width:38px;height:38px;border:1px solid #ddd6f2;border-radius:50%;background:#fff;color:#5a4aa0;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:border-color .16s ease,color .16s ease,background .16s ease,transform .12s ease}',
    '.cac-attach-btn:hover{border-color:#a98bf5;color:#6a2be0;background:#faf8ff}',
    '.cac-attach-btn:active{transform:scale(.93)}',
    '.cac-attach-btn svg{width:18px;height:18px;display:block}',
    '.cac-msg .cac-pics{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px}',
    '.cac-msg .cac-pics:last-child{margin-bottom:0}',
    '.cac-pic{display:block;max-width:150px;max-height:150px;width:auto;height:auto;border-radius:12px;object-fit:cover}',
    '.cac-contact{align-self:stretch;display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px;padding:3px 0 2px;animation:cac-fade .26s ease both}',
    '.cac-ct{display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 11px;border-radius:20px;border:1px solid #d9d2f5;background:#fff;color:#3b2a86;font:600 11.5px/1 Vazirmatn,system-ui,sans-serif;text-decoration:none;transition:border-color .16s ease,background .16s ease,transform .12s ease,filter .16s ease}',
    '.cac-ct:hover{border-color:#a98bf5;background:#f4f0ff}',
    '.cac-ct:active{transform:scale(.95)}',
    '.cac-ct svg{width:14px;height:14px;display:block;flex:0 0 auto}',
    '.cac-ct.wa{background:#25d366;color:#fff;border-color:transparent;box-shadow:0 4px 12px rgba(37,211,102,.28)}',
    '.cac-ct.tg{background:#229ed9;color:#fff;border-color:transparent;box-shadow:0 4px 12px rgba(34,158,217,.26)}',
    '.cac-ct.ig{background:linear-gradient(45deg,#f58529,#dd2a7b 55%,#8134af);color:#fff;border-color:transparent;box-shadow:0 4px 12px rgba(221,42,123,.24)}',
    '.cac-ct.wa:hover{background:#25d366;color:#fff;filter:brightness(1.05)}',
    '.cac-ct.tg:hover{background:#229ed9;color:#fff;filter:brightness(1.05)}',
    '.cac-ct.ig:hover{background:linear-gradient(45deg,#f58529,#dd2a7b 55%,#8134af);color:#fff;filter:brightness(1.05)}',
    '.cac-hist{position:absolute;top:0;left:0;right:0;bottom:0;z-index:8;display:flex;flex-direction:column;background:#fff;transform:translateX(-100%);opacity:0;visibility:hidden;pointer-events:none;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .22s ease,visibility 0s linear .3s}',
    '.cac-hist.on{transform:none;opacity:1;visibility:visible;pointer-events:auto;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .2s ease,visibility 0s}',
    '.cac-hist-head{position:relative;flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:14px 14px 15px 16px;background:#17132b;color:#fff}',
    '.cac-hist-head:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(to left,#e8009a,#8b00f0 45%,#22b8ff)}',
    '.cac-hist-title{flex:1 1 auto;min-width:0;font:800 15px/1.5 "Baloo Bhaijaan 2",Vazirmatn,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cac-hist-list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:8px;background:#f7f6fc}',
    '.cac-hi{display:flex;align-items:center;gap:6px;border:1px solid #e8e3f7;background:#fff;border-radius:16px;padding:9px 10px 9px 6px;transition:border-color .16s ease,background .16s ease,box-shadow .16s ease}',
    '.cac-hi:hover{border-color:#c9b8f7;box-shadow:0 4px 14px rgba(80,60,140,.08)}',
    '.cac-hi.on{border-color:rgba(139,0,240,.42);background:#faf8ff}',
    '.cac-hi-main{flex:1 1 auto;min-width:0;background:none;border:0;padding:2px 2px;cursor:pointer;text-align:right;font-family:inherit}',
    '.cac-hi-t{display:block;font:700 12.5px/1.75 Vazirmatn,system-ui,sans-serif;color:#17132b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cac-hi-d{display:block;font:500 11px/1.7 Vazirmatn,system-ui,sans-serif;color:#6a648a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cac-hi-x{flex:0 0 auto;width:30px;height:30px;padding:0;border:0;border-radius:50%;background:transparent;color:#8a84a8;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .16s ease,color .16s ease,transform .12s ease}',
    '.cac-hi-x:hover{background:#ffe9ee;color:#e11d48}',
    '.cac-hi-x:active{transform:scale(.9)}',
    '.cac-hi-x svg{width:13px;height:13px;display:block}',
    '.cac-hist-empty{padding:26px 12px;text-align:center;color:#6a648a;font-size:12.5px}',
    '@media (max-width:520px){',
    '.cac-root{left:14px;right:auto;bottom:14px}',
    '.cac-fab{width:50px;height:50px}',
    '.cac-fab svg{width:25px;height:25px}',
    '.cac-hint{bottom:calc(100% + 10px);max-width:min(240px,calc(100vw - 28px));padding:8px 10px;font-size:12px}',
    '.cac-panel{position:fixed;left:10px;right:auto;bottom:calc(var(--cac-kb,0px) + 10px);width:min(304px,calc(100vw - 70px));max-width:none;height:min(64dvh,470px,calc(var(--cac-vvh,100dvh) - 20px));border-radius:24px}',
    '.cac-msg{max-width:93%}',
    '}',
    '@media (max-width:360px){.cac-ttl span{display:none}}',
    '@media (prefers-reduced-motion:reduce){.cac-hint{animation:none}.cac-typing i{animation:none}.cac-panel,.cac-fab,.cac-hint,.cac-hist,.cac-x,.cac-hbtn,.cac-chip,.cac-ct,.cac-send,.cac-attach-btn,.cac-input,.cac-hi,.cac-hi-x{transition:none}.cac-msg.in,.cac-chips,.cac-contact,.cac-typing,.cac-body.enter{animation:none}}'
  ].join('');

  var ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-2.6a9 9 0 0 1 18 0V14"></path><rect x="1.3" y="12.2" width="3.2" height="5.6" rx="1.6" fill="currentColor" stroke="none"></rect><rect x="19.5" y="12.2" width="3.2" height="5.6" rx="1.6" fill="currentColor" stroke="none"></rect><rect x="4.8" y="6.8" width="14.4" height="11.6" rx="4"></rect><circle cx="9.4" cy="12.2" r="1.15" fill="currentColor" stroke="none"></circle><circle cx="14.6" cy="12.2" r="1.15" fill="currentColor" stroke="none"></circle><path d="M9.8 15.4h4.4"></path><path d="M12 6.8V4.5"></path><circle cx="12" cy="3.3" r="1.05" fill="currentColor" stroke="none"></circle><path d="M21.1 17.6c-.2 1.9-1.7 2.7-3.6 2.7"></path><circle cx="16.6" cy="20.3" r="1.05" fill="currentColor" stroke="none"></circle></svg>';
  var ICON_SPARK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l1.9 5.4 5.5 2-5.5 2L12 17.4l-1.9-5.4-5.5-2 5.5-2L12 2.6z"></path><path d="M18.6 15.4l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" opacity=".85"></path></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';
  var ICON_NEW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>';
  var ICON_HIST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"></path><path d="M3.5 4.5v4.2h4.2"></path><path d="M12 7.6V12l2.9 1.9"></path></svg>';
  var ICON_BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"></path></svg>';
  var ICON_CLIP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.4 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.2-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"></path></svg>';
  var ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>';
  var ICON_TG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path></svg>';
  var ICON_IG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"></path></svg>';

  var root, fab, panel, bodyEl, input, sendBtn, attachEl, fileInput, attachBtn, histEl, histList, histBtn, newBtn;
  var chats = [];
  var cur = null;
  var attached = [];
  var open = false;
  var histOpen = false;
  var fresh = null;
  var soft = false;
  var hintIndex = 0;

  function cleanText(t, max) {
    return String(t == null ? '' : t).replace(/\s+/g, ' ').trim().slice(0, max || 600);
  }

  function uid() {
    return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function mkChat(list) {
    var c = { id: uid(), title: '', updated: Date.now(), msgs: list || [], pending: false };
    c.title = curTitle(c);
    return c;
  }

  function curTitle(c) {
    var ms = (c && c.msgs) || [];
    for (var i = 0; i < ms.length; i++) {
      if (ms[i] && ms[i].r === 'u' && ms[i].t) return cleanText(ms[i].t, 60);
    }
    return 'گفتگوی جدید';
  }

  function restoreMsgs(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(function (m) {
      return m && (m.r === 'u' || m.r === 'a') && typeof m.t === 'string' && m.t.trim() && !m.err;
    }).slice(-MAX_MSGS).map(function (m) {
      return {
        r: m.r,
        t: m.t.slice(0, 2400),
        s: m.r === 'a' && Array.isArray(m.s) ? m.s.filter(function (x) { return typeof x === 'string'; }).slice(0, 3) : undefined
      };
    });
  }

  function slimMsgs(list) {
    return (list || []).slice(-16).filter(function (m) {
      return m && !m.err && ((m.r === 'a' && m.t) || (m.r === 'u' && m.t));
    }).map(function (m) {
      var o = { r: m.r, t: String(m.t).slice(0, 2400) };
      if (m.r === 'a' && m.s && m.s.length) o.s = m.s.slice(0, 3);
      return o;
    });
  }

  function load() {
    chats = [];
    try {
      var raw = JSON.parse(localStorage.getItem(HKEY) || 'null');
      if (raw && Array.isArray(raw.chats)) {
        raw.chats.forEach(function (c) {
          if (!c || typeof c !== 'object') return;
          var ms = restoreMsgs(c.m);
          if (!ms.length) return;
          var chat = { id: typeof c.id === 'string' && c.id ? c.id : uid(), title: '', updated: typeof c.updated === 'number' ? c.updated : Date.now(), msgs: ms, pending: false };
          chat.title = curTitle(chat);
          chats.push(chat);
        });
      }
    } catch (e) { chats = []; }
    chats = chats.slice(0, MAX_CHATS);
    try {
      var old = JSON.parse(sessionStorage.getItem(OLDKEY) || 'null');
      if (old && typeof old === 'object') {
        var oldMsgs = restoreMsgs(old.m);
        if (oldMsgs.length) {
          var legacy = mkChat(oldMsgs);
          chats.unshift(legacy);
          chats = chats.slice(0, MAX_CHATS);
        }
        if (old.o) open = true;
        sessionStorage.removeItem(OLDKEY);
      }
    } catch (e) {}
    try { if (sessionStorage.getItem(OKEY) === '1') open = true; } catch (e) {}
    cur = chats[0] || mkChat();
  }

  function persist() {
    var all = chats.slice();
    if (cur && cur.msgs && cur.msgs.length && all.indexOf(cur) === -1) all.unshift(cur);
    var keep = [];
    all.forEach(function (c) {
      var ms = slimMsgs(c.msgs);
      if (!ms.length) return;
      c.title = curTitle(c);
      keep.push({ id: c.id, title: c.title, updated: c.updated, m: ms });
    });
    chats = all.filter(function (c) { return slimMsgs(c.msgs).length; }).slice(0, MAX_CHATS);
    try {
      localStorage.setItem(HKEY, JSON.stringify({ v: 1, chats: keep.slice(0, MAX_CHATS) }));
    } catch (e) {
      try { localStorage.setItem(HKEY, JSON.stringify({ v: 1, chats: keep.slice(0, 6) })); } catch (e2) {}
    }
    try {
      if (open) sessionStorage.setItem(OKEY, '1');
      else sessionStorage.removeItem(OKEY);
    } catch (e) {}
  }

  function ensureRegistered(c) {
    var i = chats.indexOf(c);
    if (i !== -1) chats.splice(i, 1);
    chats.unshift(c);
    if (chats.length > MAX_CHATS) chats.length = MAX_CHATS;
    c.updated = Date.now();
  }

  function allowedUrl(u) {
    if (typeof u !== 'string') return null;
    if (u.charAt(0) === '/' && u.charAt(1) !== '/' && u.charAt(1) !== '\\') return 'in';
    if (/^https:\/\/(code-ara\.ir|www\.code-ara\.ir|wa\.me|t\.me|instagram\.com|www\.instagram\.com)(\/|$)/.test(u)) return 'out';
    return null;
  }

  function makeLink(text, url) {
    var kind = allowedUrl(url);
    if (!kind) return null;
    var a = document.createElement('a');
    var contact = '';
    if (/^https:\/\/wa\.me\//i.test(url)) contact = 'wa';
    else if (/^https:\/\/t\.me\//i.test(url)) contact = 'tg';
    else if (/^https:\/\/(?:www\.)?instagram\.com\//i.test(url)) contact = 'ig';
    if (contact) {
      var net = contact === 'wa' ? ['واتساپ', ICON_WA] : contact === 'tg' ? ['تلگرام', ICON_TG] : ['اینستاگرام', ICON_IG];
      a.className = 'cac-ict ' + contact;
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', net[0] + ' کدآرا، شناسه MostafaCodeara');
      var tmp = document.createElement('span');
      tmp.innerHTML = net[1];
      a.appendChild(tmp.firstChild);
      a.appendChild(document.createTextNode(net[0]));
      return a;
    }
    a.href = url;
    a.textContent = text;
    if (kind === 'out') {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    if (!/[آ-ی]/.test(text)) a.setAttribute('dir', 'ltr');
    return a;
  }

  function addLinks(frag, str) {
    var re = /(https?:\/\/[^\s)\]"«»،]+|(?:wa\.me|t\.me|(?:www\.)?instagram\.com)\/[^\s)\]"«»،]+)/g;
    var last = 0;
    var m;
    while ((m = re.exec(str))) {
      if (m.index > last) frag.appendChild(document.createTextNode(str.slice(last, m.index)));
      var raw = m[0].replace(/[.,;:!؟]+$/, '');
      var trail = m[0].slice(raw.length);
      var url = /^https?:\/\//i.test(raw) ? raw : 'https://' + raw;
      var a = makeLink(raw, url);
      if (a) frag.appendChild(a);
      else frag.appendChild(document.createTextNode(raw));
      if (trail) frag.appendChild(document.createTextNode(trail));
      last = m.index + m[0].length;
    }
    if (last < str.length) frag.appendChild(document.createTextNode(str.slice(last)));
  }

  function addPlain(frag, str) {
    var parts = str.split('**');
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if (i % 2 === 1 && parts.length > 1) {
        var b = document.createElement('b');
        addLinks(b, p);
        frag.appendChild(b);
      } else {
        addLinks(frag, p);
      }
    }
  }

  function rich(text) {
    var frag = document.createDocumentFragment();
    var re = /\[([^\]\n]{1,120})\]\(([^)\s]{1,220})\)/g;
    var last = 0;
    var m;
    while ((m = re.exec(text))) {
      if (m.index > last) addPlain(frag, text.slice(last, m.index));
      var a = makeLink(m[1], m[2]);
      if (a) frag.appendChild(a);
      else addPlain(frag, m[1]);
      last = m.index + m[0].length;
    }
    if (last < text.length) addPlain(frag, text.slice(last));
    return frag;
  }

  function addBody(el, text) {
    var lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
    var frag = document.createDocumentFragment();
    var buf = [];
    var list = null;
    function flush() {
      if (!buf.length) return;
      var t = buf.join('\n').replace(/^\n+|\n+$/g, '');
      buf = [];
      if (!t.trim()) return;
      var d = document.createElement('div');
      d.className = 'cac-p';
      d.appendChild(rich(t));
      frag.appendChild(d);
    }
    for (var i = 0; i < lines.length; i++) {
      var m = /^\s*(?:[-*•–—])\s+(.+)$/.exec(lines[i]);
      if (m) {
        flush();
        if (!list) {
          list = document.createElement('div');
          list.className = 'cac-list';
          frag.appendChild(list);
        }
        var it = document.createElement('div');
        it.className = 'cac-li';
        it.appendChild(rich(m[1]));
        list.appendChild(it);
      } else {
        list = null;
        buf.push(lines[i]);
      }
    }
    flush();
    el.appendChild(frag);
  }

  function nearBottom() {
    if (!bodyEl) return true;
    return bodyEl.scrollHeight - bodyEl.scrollTop - bodyEl.clientHeight < 90;
  }

  function scrollBottom(smooth) {
    if (!bodyEl) return;
    var reduce = false;
    try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    var top = bodyEl.scrollHeight;
    if (smooth && !reduce && bodyEl.scrollTo) {
      try {
        bodyEl.scrollTo({ top: top, behavior: 'smooth' });
        return;
      } catch (e) {}
    }
    bodyEl.scrollTop = top;
  }

  function addMsg(m, anim) {
    var el = document.createElement('div');
    el.className = 'cac-msg ' + (m.r === 'u' ? 'u' : 'a') + (anim ? ' in' : '');
    if (m.r === 'u' && m.imgs && m.imgs.length) {
      var pics = document.createElement('div');
      pics.className = 'cac-pics';
      m.imgs.forEach(function (url) {
        var im = document.createElement('img');
        im.className = 'cac-pic';
        im.src = url;
        im.alt = '';
        pics.appendChild(im);
      });
      el.appendChild(pics);
    }
    if (m.t) addBody(el, m.t);
    bodyEl.appendChild(el);
  }

  function addChips(list) {
    var wrap = document.createElement('div');
    wrap.className = 'cac-chips';
    list.forEach(function (label) {
      if (typeof label !== 'string' || !label.trim()) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cac-chip';
      b.textContent = label;
      b.addEventListener('click', function () {
        if (label === RETRY) retry();
        else submit(label);
      });
      wrap.appendChild(b);
    });
    if (wrap.children.length) bodyEl.appendChild(wrap);
  }

  function addContact() {
    var row = document.createElement('div');
    row.className = 'cac-contact';
    row.setAttribute('aria-label', 'راه‌های تماس مستقیم');
    [['wa', WA, 'واتساپ', ICON_WA], ['tg', TG, 'تلگرام', ICON_TG], ['ig', IG, 'اینستاگرام', ICON_IG]].forEach(function (c) {
      var a = document.createElement('a');
      a.className = 'cac-ct' + (c[0] ? ' ' + c[0] : '');
      a.href = c[1];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', c[2] + ' کدآرا، شناسه MostafaCodeara');
      var tmp = document.createElement('span');
      tmp.innerHTML = c[3];
      a.appendChild(tmp.firstChild);
      a.appendChild(document.createTextNode(c[2]));
      row.appendChild(a);
    });
    bodyEl.appendChild(row);
  }

  function addTyping() {
    var el = document.createElement('div');
    el.className = 'cac-typing';
    el.setAttribute('aria-label', 'در حال نوشتن پاسخ');
    el.innerHTML = '<i></i><i></i><i></i>';
    bodyEl.appendChild(el);
  }

  function readImage(file) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onerror = function () { reject(new Error('read')); };
      fr.onload = function () {
        var dataUrl = String(fr.result || '');
        var img = new Image();
        img.onload = function () {
          try {
            var w = img.naturalWidth || img.width;
            var h = img.naturalHeight || img.height;
            if (!w || !h) { resolve(dataUrl); return; }
            var scale = Math.min(1, 1280 / Math.max(w, h));
            var cw = Math.max(1, Math.round(w * scale));
            var ch = Math.max(1, Math.round(h * scale));
            var c = document.createElement('canvas');
            c.width = cw;
            c.height = ch;
            var ctx = c.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, cw, ch);
            ctx.drawImage(img, 0, 0, cw, ch);
            var out = c.toDataURL('image/jpeg', 0.84);
            resolve(out && out.length > 100 ? out : dataUrl);
          } catch (e) { resolve(dataUrl); }
        };
        img.onerror = function () { reject(new Error('decode')); };
        img.src = dataUrl;
      };
      fr.readAsDataURL(file);
    });
  }

  function addFiles(files) {
    var list = [];
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (f && /^image\/(png|jpeg|webp|gif)$/i.test(f.type || '')) list.push(f);
    }
    var room = MAX_ATTACH - attached.length;
    if (!list.length || room <= 0) return;
    list.slice(0, room).forEach(function (f) {
      readImage(f).then(function (url) {
        if (url && attached.length < MAX_ATTACH) {
          attached.push(url);
          renderAttach();
        }
      }).catch(function () {});
    });
  }

  function renderAttach() {
    if (!attachEl) return;
    attachEl.textContent = '';
    attached.forEach(function (url, i) {
      var th = document.createElement('span');
      th.className = 'cac-th';
      var im = document.createElement('img');
      im.src = url;
      im.alt = '';
      th.appendChild(im);
      var x = document.createElement('button');
      x.type = 'button';
      x.className = 'cac-th-x';
      x.textContent = '×';
      x.setAttribute('aria-label', 'حذف تصویر');
      x.addEventListener('click', function () {
        attached.splice(i, 1);
        renderAttach();
      });
      th.appendChild(x);
      attachEl.appendChild(th);
    });
    attachEl.hidden = attached.length === 0;
  }

  function paint(how) {
    if (!bodyEl || !cur) return;
    var prevTop = bodyEl.scrollTop;
    var wasNear = nearBottom();
    bodyEl.textContent = '';
    var ms = cur.msgs || [];
    if (!ms.length) {
      addMsg({ r: 'a', t: WELCOME }, soft);
      addChips(STARTER);
    } else {
      var last = ms.length - 1;
      ms.forEach(function (m, idx) {
        if (m.err) {
          addMsg({ r: 'a', t: m.t }, m === fresh);
          addChips([RETRY]);
        } else {
          addMsg(m, m === fresh);
          if (m.r === 'a' && idx === last && m.s && m.s.length) addChips(m.s);
        }
      });
    }
    if (cur.pending) addTyping();
    else addContact();
    if (sendBtn) sendBtn.disabled = !!cur.pending;
    fresh = null;
    if (soft) {
      bodyEl.classList.remove('enter');
      void bodyEl.offsetWidth;
      bodyEl.classList.add('enter');
      soft = false;
    }
    if (how === 'smooth') scrollBottom(true);
    else if (how === 'jump') scrollBottom(false);
    else if (how === 'smart') {
      if (wasNear) scrollBottom(true);
      else bodyEl.scrollTop = prevTop;
    } else bodyEl.scrollTop = prevTop;
  }

  function request(chat) {
    var recent = chat.msgs.filter(function (m) { return !m.err; }).slice(-10);
    var lastUser = -1;
    recent.forEach(function (m, i) { if (m.r === 'u') lastUser = i; });
    var history = [];
    recent.forEach(function (m, i) {
      if (m.r === 'u' && m.imgs && m.imgs.length && i === lastUser) {
        var parts = [];
        if (m.t) parts.push({ type: 'text', text: m.t });
        m.imgs.forEach(function (u) { parts.push({ type: 'image_url', image_url: { url: u } }); });
        history.push({ role: 'user', content: parts });
      } else if (m.t) {
        history.push({ role: m.r === 'u' ? 'user' : 'assistant', content: m.t });
      }
    });
    var settled = false;
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 30000);
    function done(msg) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      chat.pending = false;
      chat.msgs.push(msg);
      if (chat.msgs.length > MAX_MSGS) chat.msgs = chat.msgs.slice(-MAX_MSGS);
      chat.updated = Date.now();
      if (chat === cur) {
        fresh = msg;
        paint('keep');
      }
      persist();
      if (histOpen) renderHist();
    }
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) {
        return { ok: res.ok, data: data };
      });
    }).then(function (r) {
      if (!r.ok || !r.data || !r.data.ok || typeof r.data.answer !== 'string' || !r.data.answer.trim()) {
        var e = new Error('bad');
        e.hint = r.data && typeof r.data.message === 'string' ? r.data.message : '';
        throw e;
      }
      var s = Array.isArray(r.data.suggestions) ? r.data.suggestions.filter(function (x) {
        return typeof x === 'string' && x.trim().length >= 4;
      }).slice(0, 3) : [];
      done({ r: 'a', t: r.data.answer.trim(), s: s });
    }).catch(function (e) {
      var hint = e && e.hint ? e.hint + ' ' : 'الان نتوانستم پاسخ بدهم. ';
      done({
        r: 'a',
        err: true,
        t: hint + 'چند لحظه‌ی دیگر دوباره تلاش کنید، یا مستقیم در [واتساپ](' + WA + ') یا [تلگرام](' + TG + ') پیام بدهید.'
      });
    });
  }

  function submit(text) {
    if (!cur || cur.pending) return;
    var t = cleanText(text, 600);
    if (!t && !attached.length) return;
    var um = { r: 'u', t: t, imgs: attached.slice() };
    cur.msgs.push(um);
    if (cur.msgs.length > MAX_MSGS) cur.msgs = cur.msgs.slice(-MAX_MSGS);
    fresh = um;
    attached = [];
    renderAttach();
    if (input) input.value = '';
    if (fileInput) fileInput.value = '';
    cur.pending = true;
    ensureRegistered(cur);
    paint('smooth');
    persist();
    request(cur);
  }

  function retry() {
    if (!cur || cur.pending) return;
    var ms = cur.msgs;
    while (ms.length && ms[ms.length - 1].err) ms.pop();
    if (!ms.length || ms[ms.length - 1].r !== 'u') {
      fresh = null;
      paint('keep');
      persist();
      return;
    }
    if (chats.indexOf(cur) === -1) ensureRegistered(cur);
    cur.pending = true;
    fresh = null;
    paint('keep');
    request(cur);
  }

  function focusInput() {
    if (!input) return;
    setTimeout(function () {
      try { input.focus({ preventScroll: true }); } catch (e) { try { input.focus(); } catch (e2) {} }
    }, 60);
  }

  function setOpen(v, focus) {
    open = !!v;
    if (!root || !panel) return;
    root.classList.toggle('on', open);
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (histOpen) toggleHist(false, true);
    if (open) {
      if (focus !== false) focusInput();
      scrollBottom(false);
    } else if (focus !== false) {
      try { fab.focus({ preventScroll: true }); } catch (e) {}
    }
    persist();
  }

  function newChat() {
    if (histOpen) toggleHist(false, true);
    if (!cur.msgs.length && !cur.pending) {
      if (input) input.value = '';
      attached = [];
      renderAttach();
      if (open) focusInput();
      return;
    }
    if (cur && cur.msgs.length) persist();
    cur = mkChat();
    attached = [];
    renderAttach();
    if (input) input.value = '';
    fresh = null;
    soft = true;
    paint('jump');
    persist();
    if (open) focusInput();
  }

  function openChat(c) {
    if (histOpen) toggleHist(false, true);
    if (cur && cur.msgs.length) persist();
    cur = c;
    attached = [];
    renderAttach();
    if (input) input.value = '';
    fresh = null;
    soft = true;
    paint('jump');
    if (open) focusInput();
  }

  function fmtDate(t) {
    try {
      return new Intl.DateTimeFormat('fa-IR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(t));
    } catch (e) { return ''; }
  }

  function renderHist() {
    if (!histList) return;
    histList.textContent = '';
    var list = chats.filter(function (c) { return c && c.msgs && c.msgs.length; });
    if (!list.length) {
      var em = document.createElement('div');
      em.className = 'cac-hist-empty';
      em.textContent = 'هنوز گفتگویی ثبت نشده است.';
      histList.appendChild(em);
      return;
    }
    list.forEach(function (c) {
      var row = document.createElement('div');
      row.className = 'cac-hi' + (c === cur ? ' on' : '');
      var main = document.createElement('button');
      main.type = 'button';
      main.className = 'cac-hi-main';
      var tt = document.createElement('span');
      tt.className = 'cac-hi-t';
      tt.textContent = curTitle(c);
      main.appendChild(tt);
      var dt = fmtDate(c.updated);
      if (dt) {
        var dd = document.createElement('span');
        dd.className = 'cac-hi-d';
        dd.textContent = dt;
        main.appendChild(dd);
      }
      main.addEventListener('click', function () { openChat(c); });
      row.appendChild(main);
      var x = document.createElement('button');
      x.type = 'button';
      x.className = 'cac-hi-x';
      x.setAttribute('aria-label', 'حذف گفتگو');
      x.innerHTML = ICON_X;
      x.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var i = chats.indexOf(c);
        if (i !== -1) chats.splice(i, 1);
        if (c === cur) {
          cur = mkChat();
          fresh = null;
          soft = true;
          paint('jump');
        }
        persist();
        renderHist();
      });
      row.appendChild(x);
      histList.appendChild(row);
    });
  }

  function toggleHist(v, silent) {
    histOpen = !!v;
    if (!histEl) return;
    histEl.classList.toggle('on', histOpen);
    histEl.setAttribute('aria-hidden', histOpen ? 'false' : 'true');
    if (histBtn) histBtn.setAttribute('aria-expanded', histOpen ? 'true' : 'false');
    if (histOpen) renderHist();
    else if (!silent && open) focusInput();
  }

  function startHint(hintEl) {
    var tx = hintEl ? hintEl.querySelector('.cac-hint-t') : null;
    if (!hintEl || !tx) return;
    var hinted = setTimeout(function () { root.classList.add('hinted'); }, 1600);
    hintEl.addEventListener('click', function () {
      clearTimeout(hinted);
      root.classList.add('hinted');
      var q = MIND[hintIndex % MIND.length];
      setOpen(true, false);
      submit(q);
    });
    setInterval(function () {
      if (open || (cur && cur.pending)) return;
      hintIndex = (hintIndex + 1) % MIND.length;
      tx.classList.add('swap');
      setTimeout(function () {
        tx.textContent = MIND[hintIndex];
        tx.classList.remove('swap');
      }, 260);
    }, 5200);
  }

  function watchHero() {
    function check() {
      var hero = document.getElementById('top');
      if (!hero) return;
      var r = hero.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 0;
      var passed = r.bottom <= 24 || r.top >= vh - 24;
      root.classList.toggle('ca-hide', !passed);
    }
    document.addEventListener('scroll', check, { capture: true, passive: true });
    window.addEventListener('resize', check);
    window.addEventListener('load', check);
    var n = 0;
    var tm = setInterval(function () { check(); if (++n > 20) clearInterval(tm); }, 300);
    check();
  }

  function watchKeyboard() {
    var vv = window.visualViewport;
    if (!vv || !root) return;
    var rafId = 0;
    function apply() {
      rafId = 0;
      var ih = window.innerHeight || document.documentElement.clientHeight || 0;
      var vh = vv.height || ih;
      var top = vv.offsetTop || 0;
      var kb = Math.max(0, Math.round(ih - vh - top));
      root.style.setProperty('--cac-kb', kb + 'px');
      root.style.setProperty('--cac-vvh', Math.round(vh) + 'px');
    }
    function on() { if (!rafId) rafId = requestAnimationFrame(apply); }
    vv.addEventListener('resize', on);
    vv.addEventListener('scroll', on);
    window.addEventListener('resize', on);
    window.addEventListener('orientationchange', on);
    apply();
  }

  function build() {
    var style = document.createElement('style');
    style.id = 'cac-style';
    style.textContent = css;
    document.head.appendChild(style);

    root = document.createElement('div');
    root.className = 'cac-root';
    root.innerHTML = ''
      + '<button class="cac-hint" type="button" aria-label="گفت‌وگو با دستیار کدآرا"><span class="cac-hint-t">' + MIND[0] + '</span></button>'
      + '<button class="cac-fab" type="button" aria-label="گفت‌وگو با دستیار کدآرا" aria-expanded="false" aria-controls="cac-panel">' + ICON_CHAT + '</button>'
      + '<section class="cac-panel" id="cac-panel" role="dialog" aria-modal="false" aria-label="دستیار کدآرا" aria-hidden="true">'
      + '<header class="cac-head">'
      + '<span class="cac-ava" aria-hidden="true">' + ICON_SPARK + '</span>'
      + '<div class="cac-ttl"><b>دستیار کدآرا</b><span>راهنمای خدمات، تعرفه‌ها و صفحات سایت</span></div>'
      + '<button class="cac-hbtn cac-new" type="button" aria-label="گفت‌وگوی جدید" title="گفت‌وگوی جدید">' + ICON_NEW + '</button>'
      + '<button class="cac-hbtn cac-histbtn" type="button" aria-label="تاریخچه گفتگوها" title="تاریخچه گفتگوها" aria-expanded="false" aria-controls="cac-hist">' + ICON_HIST + '</button>'
      + '<button class="cac-x" type="button" aria-label="بستن گفت‌وگو">' + ICON_X + '</button>'
      + '</header>'
      + '<div class="cac-body" id="cac-body" aria-live="polite"></div>'
      + '<div class="cac-attach" aria-label="تصاویر پیوست" hidden></div>'
      + '<form class="cac-form" autocomplete="off" novalidate>'
      + '<button class="cac-attach-btn" type="button" aria-label="پیوست تصویر">' + ICON_CLIP + '</button>'
      + '<input class="cac-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden>'
      + '<input class="cac-input" type="text" name="q" maxlength="600" enterkeyhint="send" placeholder="سؤال خود را بنویسید…" aria-label="سؤال شما">'
      + '<button class="cac-send" type="submit" aria-label="ارسال">' + ICON_SEND + '</button>'
      + '</form>'
      + '<div class="cac-hist" id="cac-hist" aria-hidden="true">'
      + '<div class="cac-hist-head">'
      + '<button class="cac-hbtn cac-hist-back" type="button" aria-label="بازگشت به گفت‌وگو">' + ICON_BACK + '</button>'
      + '<b class="cac-hist-title">گفتگوهای پیشین</b>'
      + '</div>'
      + '<div class="cac-hist-list"></div>'
      + '</div>'
      + '</section>';
    document.body.appendChild(root);

    fab = root.querySelector('.cac-fab');
    panel = root.querySelector('.cac-panel');
    bodyEl = root.querySelector('.cac-body');
    input = root.querySelector('.cac-input');
    sendBtn = root.querySelector('.cac-send');
    attachEl = root.querySelector('.cac-attach');
    fileInput = root.querySelector('.cac-file');
    attachBtn = root.querySelector('.cac-attach-btn');
    histEl = root.querySelector('.cac-hist');
    histList = root.querySelector('.cac-hist-list');
    histBtn = root.querySelector('.cac-histbtn');
    newBtn = root.querySelector('.cac-new');

    attachBtn.addEventListener('click', function () { fileInput.click(); });
    fileInput.addEventListener('change', function () {
      if (fileInput.files && fileInput.files.length) addFiles(fileInput.files);
      fileInput.value = '';
    });
    panel.addEventListener('paste', function (e) {
      var dt = e.clipboardData || window.clipboardData;
      if (!dt) return;
      var files = [];
      if (dt.items && dt.items.length) {
        for (var i = 0; i < dt.items.length; i++) {
          var it = dt.items[i];
          if (it && it.kind === 'file' && /^image\//i.test(it.type || '')) {
            var f = it.getAsFile && it.getAsFile();
            if (f) files.push(f);
          }
        }
      }
      if (!files.length && dt.files && dt.files.length) {
        for (var j = 0; j < dt.files.length; j++) {
          if (/^image\//i.test(dt.files[j].type || '')) files.push(dt.files[j]);
        }
      }
      if (files.length) {
        e.preventDefault();
        addFiles(files);
      }
    });

    fab.addEventListener('click', function () { setOpen(!open); });
    root.querySelector('.cac-x').addEventListener('click', function () { setOpen(false); });
    newBtn.addEventListener('click', function () { newChat(); });
    histBtn.addEventListener('click', function () { toggleHist(true); });
    root.querySelector('.cac-hist-back').addEventListener('click', function () { toggleHist(false); });
    root.querySelector('.cac-form').addEventListener('submit', function (e) {
      e.preventDefault();
      submit(input.value);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (histOpen) toggleHist(false);
      else if (open) setOpen(false);
    });

    startHint(root.querySelector('.cac-hint'));
    watchHero();
    watchKeyboard();
    renderAttach();
    paint('jump');
    setOpen(open, false);
  }

  function start() {
    load();
    build();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
