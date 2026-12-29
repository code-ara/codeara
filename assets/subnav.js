(function(){
  var nav=document.querySelector('.subnav');
  var host=document.getElementById('sub-content');
  if(!nav||!host||!window.fetch||!window.DOMParser||!history.pushState) return;
  var busy=false, MIN=320;
  var norm=function(p){ return (p||'').replace(/\/+$/,'')||'/'; };
  function setBusy(on){
    if(on){ host.classList.add('is-loading'); host.setAttribute('aria-busy','true'); }
    else{ host.classList.remove('is-loading'); host.removeAttribute('aria-busy'); }
  }
  function mark(url){
    var path;
    try{ path=norm(new URL(url,location.href).pathname); }catch(e){ return; }
    var links=nav.querySelectorAll('a');
    for(var i=0;i<links.length;i++){
      if(norm(links[i].pathname)===path) links[i].setAttribute('aria-current','page');
      else links[i].removeAttribute('aria-current');
    }
  }
  function runScripts(root){
    var old=root.querySelectorAll('script');
    for(var i=0;i<old.length;i++){
      var s=document.createElement('script');
      for(var j=0;j<old[i].attributes.length;j++) s.setAttribute(old[i].attributes[j].name,old[i].attributes[j].value);
      if(!old[i].src) s.textContent=old[i].textContent;
      old[i].parentNode.replaceChild(s,old[i]);
    }
  }
  function swap(html,url,push){
    var doc=new DOMParser().parseFromString(html,'text/html');
    var next=doc.getElementById('sub-content');
    if(!next) throw new Error('subnav: no content');
    if(doc.title) document.title=doc.title;
    var h=document.querySelector('.tb-title'), hn=doc.querySelector('.tb-title');
    if(h&&hn) h.textContent=hn.textContent;
    var l=document.querySelector('.lead'), ln=doc.querySelector('.lead');
    if(l&&ln) l.innerHTML=ln.innerHTML;
    var c=document.querySelector('.crumbs'), cn=doc.querySelector('.crumbs');
    if(c&&cn&&c.innerHTML!==cn.innerHTML) c.innerHTML=cn.innerHTML;
    host.innerHTML=next.innerHTML;
    if(push) history.pushState({subnav:1},'',url);
    mark(url);
    var r=nav.getBoundingClientRect();
    if(r.top<0) window.scrollTo(0, Math.max(0, window.pageYOffset+r.top-14));
    runScripts(host);
  }
  function go(url,push){
    if(busy) return;
    busy=true; setBusy(true);
    var t0=Date.now();
    fetch(url,{cache:'no-cache'}).then(function(r){
      if(!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function(html){
      var wait=Math.max(0,MIN-(Date.now()-t0));
      return new Promise(function(res){ setTimeout(res,wait); }).then(function(){ swap(html,url,push); });
    }).then(function(){
      busy=false; setBusy(false);
    }).catch(function(){
      location.href=url;
    });
  }
  nav.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest?e.target.closest('a[href]'):null;
    if(!a||a.target) return;
    var u;
    try{ u=new URL(a.href,location.href); }catch(err){ return; }
    if(u.origin!==location.origin) return;
    e.preventDefault();
    if(norm(u.pathname)===norm(location.pathname)) return;
    go(u.href,true);
  });
  window.addEventListener('popstate',function(){
    go(location.href,false);
  });
})();
