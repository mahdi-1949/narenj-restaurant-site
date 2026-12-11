(() => {
 const trigger=document.querySelector('.mega-trigger'),mega=document.querySelector('.mega-panel'),toggle=document.querySelector('.atelier-toggle'),mobile=document.querySelector('.mobile-panel');
 const desktop=matchMedia('(min-width:901px)');
 const setMega=open=>{mega.hidden=!open;trigger.setAttribute('aria-expanded',String(open));};
 const setMobile=open=>{mobile.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'بستن منو':'باز کردن منو');document.body.classList.toggle('atelier-menu-open',open);document.querySelector('main').inert=open;document.querySelector('footer').inert=open;};
 trigger.addEventListener('click',()=>setMega(mega.hidden));
 toggle.addEventListener('click',()=>{setMobile(mobile.hidden);if(!mobile.hidden)mobile.querySelector('a').focus();});
 document.addEventListener('click',e=>{if(!e.target.closest('.atelier-header'))setMega(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!mega.hidden){setMega(false);trigger.focus();}if(!mobile.hidden){setMobile(false);toggle.focus();}}
 if(e.key==='Tab'&&!mobile.hidden){const controls=[toggle,...mobile.querySelectorAll('a,summary')].filter(el=>el.getClientRects().length);const first=controls[0],last=controls.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
 const disclosure=document.querySelector('.footer-disclosure');const adapt=()=>{setMega(false);setMobile(false);disclosure.open=desktop.matches;};desktop.addEventListener('change',adapt);adapt();
 document.querySelectorAll('.mega-list a').forEach(link=>{const preview=()=>{document.querySelector('.mega-photo img').src=link.dataset.preview;};link.addEventListener('mouseenter',preview);link.addEventListener('focus',preview);});
 const current=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.atelier-nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');});
 if(current==='menu.html')trigger.setAttribute('aria-current','page');
 const category=new URLSearchParams(location.search).get('category');const filter=[...document.querySelectorAll('[data-menu-filter]')].find(el=>el.dataset.menuFilter===category);if(filter)filter.click();
 document.querySelectorAll('[data-menu-detail]').forEach(button=>button.addEventListener('click',()=>{const source=button.closest('article').querySelector('img');const image=document.querySelector('.dialog-dish-photo');image.src=source.currentSrc||source.src;image.alt=source.alt;}));
})();
