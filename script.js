(function(){
  var dlg=document.getElementById("dlg"),di=document.getElementById("dimg"),pi=document.getElementById("pimg");
  document.getElementById("pbtn").onclick=function(){di.src=pi.src;di.alt=pi.alt;dlg.showModal()};
  document.getElementById("dx").onclick=function(){dlg.close()};
  dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});

  var links=[].slice.call(document.querySelectorAll("#nav a"));
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})}
    });
  },{rootMargin:"-45% 0px -50% 0px"});
  ["home","tentang","carousel","musik","animasi"].forEach(function(id){io.observe(document.getElementById(id))});

  if(!(window.CSS&&CSS.supports("animation-timeline","scroll()"))){
    var p=document.getElementById("prog");
    var f=function(){var h=document.documentElement;var m=h.scrollHeight-h.clientHeight;p.style.transform="scaleX("+(m>0?h.scrollTop/m:0)+")"};
    addEventListener("scroll",f,{passive:true});f();
  }
})();
