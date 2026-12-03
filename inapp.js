/* In-app browsers (TikTok above all) block App Store links on iPhone: the tap shows
   "Action can't be completed". On iPhone inside TikTok/Instagram/Facebook, a tap on an App Store link
   first asks iOS to open it in Safari (x-safari-https, iOS 17+); if the page is still showing after a
   moment, a sheet explains how to open the page in Safari, with a Copy link button. Elsewhere: no change. */
(function(){try{
  var ua=navigator.userAgent||"";
  var ios=/iPhone|iPad|iPod/.test(ua);
  var inApp=/BytedanceWebview|musical_ly|TikTok|Bytedance|Instagram|FBAN|FBAV|FB_IAB/i.test(ua);
  if(!ios||!inApp) return;
  var app=/Instagram/i.test(ua)?"Instagram":/FBAN|FBAV|FB_IAB/i.test(ua)?"Facebook":"TikTok";
  function sheet(href){
    var old=document.getElementById("hl-inapp"); if(old) old.remove();
    var d=document.createElement("div"); d.id="hl-inapp";
    d.setAttribute("style","position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);display:flex;align-items:flex-start;justify-content:center;padding:16px;font-family:inherit");
    d.innerHTML='<div style="margin-top:8px;max-width:420px;width:100%;background:#ECE7DB;color:#1A0C04;border-radius:14px;padding:20px 18px;box-shadow:0 10px 40px rgba(0,0,0,.5)">'
      +'<div style="text-align:right;font-size:28px;line-height:1;margin:-6px -2px 2px 0">&#8599;</div>'
      +'<div style="font-size:21px;font-weight:700;margin-bottom:8px">Open in Safari to download</div>'
      +'<div style="font-size:17px;line-height:1.45">'+app+'’s browser can’t open the App Store. Tap <b>•••</b> at the top right, then <b>Open in browser</b>.<br><br>Or search <b>Hunt Logic</b> in the App Store.</div>'
      +'<button id="hl-copy" style="margin-top:16px;width:100%;font:inherit;font-size:18px;font-weight:700;padding:13px;border:0;border-radius:10px;background:#1A0C04;color:#FFF1E6">Copy link</button>'
      +'<button id="hl-close" style="margin-top:10px;width:100%;font:inherit;font-size:16px;padding:10px;border:0;background:none;color:#1A0C04">Close</button></div>';
    document.body.appendChild(d);
    d.addEventListener("click",function(e){ if(e.target===d) d.remove(); });
    document.getElementById("hl-close").onclick=function(){ d.remove(); };
    document.getElementById("hl-copy").onclick=function(){
      var b=this, t=href;
      function done(){ b.textContent="Copied. Paste it in Safari"; }
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done,function(){ prompt("Copy this link:",t); });
      else { var i=document.createElement("input"); i.value=t; document.body.appendChild(i); i.select(); try{document.execCommand("copy");done();}catch(_){} i.remove(); }
    };
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest('a[href*="apps.apple.com"]'); if(!a) return;
    e.preventDefault();
    var href=a.href;
    try{ location.href="x-safari-"+href; }catch(_){}
    setTimeout(function(){ if(!document.hidden) sheet(href); },1200);
  },true);
}catch(e){}})();
