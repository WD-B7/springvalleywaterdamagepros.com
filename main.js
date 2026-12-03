(function(){var nav=document.querySelector('.site-nav');var btn=document.querySelector('.navtoggle');if(!nav||!btn)return;
function setOpen(o){nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o?'true':'false');}
btn.addEventListener('click',function(){setOpen(!nav.classList.contains('open'));});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setOpen(false);}});
nav.querySelectorAll('.navpanel a').forEach(function(a){a.addEventListener('click',function(){setOpen(false);});});
})();
