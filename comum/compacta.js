(function(){var d=document,S=[].slice.call(d.querySelectorAll('details.s')),b=d.getElementById('tudo');
function h(){var i;try{i=decodeURIComponent(location.hash.slice(1))}catch(e){return}var t=i&&d.getElementById(i);if(!t)return;for(var p=t;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;requestAnimationFrame(function(){t.scrollIntoView()})}
addEventListener('hashchange',h);h();
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&a.hash&&a.hash===location.hash&&a.pathname===location.pathname)h()});
function r(){if(b)b.textContent=S.every(function(x){return x.open})?'Fechar todas':'Abrir todas'}
if(b){b.hidden=false;b.onclick=function(){var o=!S.every(function(x){return x.open});S.forEach(function(x){x.open=o});r()};S.forEach(function(x){x.addEventListener('toggle',r)});r()}
var g=d.querySelector('.gn [aria-current]');if(g&&g.parentNode.scrollWidth>g.parentNode.clientWidth)g.parentNode.scrollLeft=g.offsetLeft-60;
var z=[];addEventListener('beforeprint',function(){z=[].slice.call(d.querySelectorAll('details:not([open])'));z.forEach(function(x){x.open=true})});addEventListener('afterprint',function(){z.forEach(function(x){x.open=false})})})();
