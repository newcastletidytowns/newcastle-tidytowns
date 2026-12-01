/* Seasonal theme for Newcastle Tidy Towns — changes automatically by date.
   Adds a greeting ribbon and a seasonal hero motif (leaves / snow / blossom)
   or photo (summer / christmas). Decorative only; respects reduced motion. */
(function(){
  function season(){
    var d=new Date(), m=d.getMonth()+1, day=d.getDate();
    if(m===12 && day<=27) return "christmas";
    if(m===12 || (m===1 && day<=6)) return "newyear";
    if(m===1 || m===2) return "winter";
    if(m>=3 && m<=5) return "spring";
    if(m>=6 && m<=8) return "summer";
    return "autumn";
  }
  var GREET={
    autumn:"Happy autumn from Newcastle Tidy Towns",
    winter:"Winter greetings from Newcastle Tidy Towns",
    christmas:"Merry Christmas from Newcastle Tidy Towns",
    newyear:"Happy New Year from Newcastle Tidy Towns",
    spring:"Happy spring from Newcastle Tidy Towns",
    summer:"Happy summer from Newcastle Tidy Towns"
  };
  var key=season();
  document.documentElement.setAttribute("data-season", key);
  function build(){
    if(!document.querySelector(".season-greet")){
      var g=document.createElement("div");
      g.className="season-greet";
      g.setAttribute("role","region");
      g.setAttribute("aria-label","Seasonal greeting");
      g.textContent=GREET[key]||GREET.autumn;
      document.body.insertBefore(g, document.body.firstChild);
    }
    var hero=document.querySelector(".hero,.page-hero");
    if(hero && !hero.querySelector(".season-fx")){
      var photo=document.createElement("div");
      photo.className="season-photo"; photo.setAttribute("aria-hidden","true");
      photo.innerHTML='<div class="s-bg"></div><div class="s-ov"></div>';
      if(key==="christmas"){
        photo.innerHTML+='<div class="xs-fly"><img src="images/xmas-sleigh-silhouette.webp" alt="" width="672" height="185" decoding="async"></div>';
      }
      var fx=document.createElement("div");
      fx.className="season-fx"; fx.setAttribute("aria-hidden","true");
      fx.innerHTML=new Array(11).join("<span></span>");
      hero.insertBefore(fx, hero.firstChild);
      hero.insertBefore(photo, hero.firstChild);
      /* Pause / play control for the moving decoration (WCAG 2.2.2) */
      var KEY="ntt-motion-paused", root=document.documentElement, paused=false;
      try{ paused = localStorage.getItem(KEY)==="1"; }catch(e){}
      var btn=document.createElement("button");
      btn.type="button"; btn.className="motion-toggle";
      function sync(){
        root.classList.toggle("motion-paused", paused);
        btn.innerHTML='<span aria-hidden="true">'+(paused?"\u25B6":"\u275A\u275A")+'</span> '+(paused?"Play animations":"Pause animations");
      }
      btn.addEventListener("click", function(){
        paused=!paused; sync();
        try{ localStorage.setItem(KEY, paused ? "1" : "0"); }catch(e){}
      });
      sync();
      var ctr=document.createElement("div"); ctr.className="hero-controls";
      ctr.appendChild(btn); hero.appendChild(ctr);
      /* Optional Christmas music: nothing downloads or plays until pressed */
      if(key==="christmas"){
        var mb=document.createElement("button"), au=null, playing=false;
        mb.type="button"; mb.className="music-toggle";
        function msync(){ mb.innerHTML='<span aria-hidden="true">'+(playing?"\u25A0":"\u266B")+'</span> '+(playing?"Stop music":"Play Christmas music"); }
        mb.addEventListener("click", function(){
          if(!au){ au=new Audio("audio/jingle-bells.mp3"); au.loop=true; au.volume=0.35; }
          if(playing){ au.pause(); playing=false; }
          else { var p=au.play(); playing=true; if(p&&p.catch){ p.catch(function(){ playing=false; msync(); }); } }
          msync();
        });
        msync(); ctr.insertBefore(mb, btn);
      }
    }
  }
  if(document.readyState!=="loading") build();
  else document.addEventListener("DOMContentLoaded", build);
})();
