(function(){
var LANGS=["en", "zh-Hant", "zh-Hans", "ja", "ko", "fr", "fr-CA", "es", "es-MX", "de", "it", "nl", "pt-BR", "pt-PT"];
function norm(l){if(!l)return null;l=String(l).replace(/_/g,"-");var x=l.toLowerCase();
 if(x.indexOf("zh")===0){return (/hant|tw|hk|mo/.test(x))?"zh-Hant":"zh-Hans";}
 if(x.indexOf("fr")===0){return /ca/.test(x)?"fr-CA":"fr";}
 if(x.indexOf("es")===0){return (/mx|419|us|latam/.test(x))?"es-MX":"es";}
 if(x.indexOf("pt")===0){return (/pt-pt|^pt$/.test(x) && x!=="pt-br")?"pt-PT":"pt-BR";}
 var two=x.slice(0,2);
 var m={en:"en",ja:"ja",ko:"ko",de:"de",it:"it",nl:"nl"};
 return m[two]||null;}
function pick(){var h=norm(decodeURIComponent((location.hash||"").slice(1)));if(h)return h;
 try{var s=norm(localStorage.getItem("cd-lang"));if(s)return s;}catch(e){}
 var ls=navigator.languages||[navigator.language];for(var i=0;i<ls.length;i++){var n=norm(ls[i]);if(n)return n;}
 return "en";}
function apply(L,save){if(LANGS.indexOf(L)<0)L="en";
 document.documentElement.setAttribute("lang",L);
 var els=document.querySelectorAll("[data-lang]");for(var i=0;i<els.length;i++){els[i].classList.toggle("is-active",els[i].getAttribute("data-lang")===L);}
 var bs=document.querySelectorAll("[data-set-lang]");for(var j=0;j<bs.length;j++){bs[j].setAttribute("aria-pressed",bs[j].getAttribute("data-set-lang")===L?"true":"false");}
 if(save){try{localStorage.setItem("cd-lang",L);}catch(e){}
  var links=document.querySelectorAll("nav a, p a");for(var k=0;k<links.length;k++){var a=links[k];var hr=a.getAttribute("href");if(hr&&hr.indexOf("mailto:")!==0){a.setAttribute("href",hr.split("#")[0]+"#"+L);}}
  if(history.replaceState){history.replaceState(null,"","#"+L);}else{location.hash=L;}}}
document.addEventListener("DOMContentLoaded",function(){apply(pick(),true);
 var bs=document.querySelectorAll("[data-set-lang]");for(var j=0;j<bs.length;j++){(function(b){b.addEventListener("click",function(){apply(b.getAttribute("data-set-lang"),true);});})(bs[j]);}});
window.addEventListener("hashchange",function(){var h=norm(decodeURIComponent((location.hash||"").slice(1)));if(h)apply(h,true);});
})();
