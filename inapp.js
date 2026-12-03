/* TikTok's in-app browser on iPhone blocks every App Store link ("Action can't be completed"), and
   nothing a web page does can open Safari from inside it. So, on iPhone inside TikTok only:
   - a bar pinned at the top points at TikTok's ••• menu ("Open in browser") as soon as the page loads;
   - the App Store buttons read "Open in Safari to download" and, tapped, explain the same with a Copy link button.
   Once the page is in Safari, the Smart App Banner (apple-itunes-app meta) and the buttons open the App Store
   in one tap. Instagram and Facebook open App Store links fine, so they're left alone. */
(function(){try{
  var ua=navigator.userAgent||"";
  if(!/iPhone|iPad|iPod/.test(ua)||!/BytedanceWebview|musical_ly|TikTok|Bytedance/i.test(ua)) return;
  var css=document.createElement("style");
  css.textContent="#hl-bar{position:fixed;top:0;left:0;right:0;z-index:9998;background:#FF6A2B;color:#1A0C04;font-weight:700;font-size:16px;line-height:1.3;padding:12px 56px 12px 16px;box-shadow:0 4px 18px rgba(0,0,0,.45)}"
    +"#hl-bar .arr{position:absolute;right:14px;top:4px;font-size:34px;line-height:1;animation:hlb 1s ease-in-out infinite}"
    +"@keyframes hlb{50%{transform:translate(4px,-4px)}}body{padding-top:66px}";
  document.head.appendChild(css);
  var bar=document.createElement("div"); bar.id="hl-bar";
  bar.innerHTML='To download: tap <b>•••</b> up here, then <b>Open in browser</b><span class="arr">↗</span>';
  document.body.appendChild(bar);
  document.querySelectorAll('a[href*="apps.apple.com"]').forEach(function(a){
    var svg=a.querySelector("svg"); a.textContent=""; if(svg) a.appendChild(svg);
    a.appendChild(document.createTextNode(a.classList.contains("store-btn")?"Open in Safari to download":"Open in Safari"));
  });
  function sheet(href){
    var old=document.getElementById("hl-inapp"); if(old) old.remove();
    var d=document.createElement("div"); d.id="hl-inapp";
    d.setAttribute("style","position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);display:flex;align-items:flex-start;justify-content:center;padding:16px");
    d.innerHTML='<div style="margin-top:8px;max-width:420px;width:100%;background:#ECE7DB;color:#1A0C04;border-radius:14px;padding:20px 18px;box-shadow:0 10px 40px rgba(0,0,0,.5)">'
      +'<div style="text-align:right;font-size:30px;line-height:1;margin:-6px -2px 2px 0">↗</div>'
      +'<div style="font-size:21px;font-weight:700;margin-bottom:8px">TikTok blocks the App Store</div>'
      +'<div style="font-size:17px;line-height:1.45">Tap <b>•••</b> at the top right, then <b>Open in browser</b>. Safari opens this page and the download button works.<br><br>Or open the App Store and search <b>Hunt Logic</b>.</div>'
      +'<button id="hl-copy" style="margin-top:16px;width:100%;font:inherit;font-size:18px;font-weight:700;padding:13px;border:0;border-radius:10px;background:#1A0C04;color:#FFF1E6">Copy App Store link</button>'
      +'<button id="hl-close" style="margin-top:10px;width:100%;font:inherit;font-size:16px;padding:10px;border:0;background:none;color:#1A0C04">Close</button></div>';
    document.body.appendChild(d);
    d.addEventListener("click",function(e){ if(e.target===d) d.remove(); });
    document.getElementById("hl-close").onclick=function(){ d.remove(); };
    document.getElementById("hl-copy").onclick=function(){
      var b=this; function done(){ b.textContent="Copied. Paste it in Safari"; }
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(href).then(done,function(){});
      else { var i=document.createElement("input"); i.value=href; document.body.appendChild(i); i.select(); try{document.execCommand("copy");done();}catch(_){} i.remove(); }
    };
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest('a[href*="apps.apple.com"]'); if(!a) return;
    e.preventDefault(); sheet(a.href);
  },true);
}catch(e){}})();
