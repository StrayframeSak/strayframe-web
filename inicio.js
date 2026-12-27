// Elige el idioma: el guardado o el del teléfono
(()=>{let l;try{l=localStorage.getItem('sf-idioma')}catch{}l=l||((navigator.language||'es').startsWith('es')?'es':'en');const s=document.createElement('script');s.src='app.'+l+'.js';document.body.append(s)})();
