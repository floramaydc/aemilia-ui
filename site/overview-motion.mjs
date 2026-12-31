const overview=document.querySelector('[data-overview-motion]'),toggle=overview?.querySelector('[data-overview-motion-toggle]');
if(overview&&toggle){
 const preference=matchMedia('(prefers-reduced-motion: reduce)');let paused=preference.matches;
 function render(){overview.dataset.overviewMotion=paused?'paused':'playing';toggle.setAttribute('aria-pressed',String(paused));toggle.setAttribute('aria-label',paused?'Play motion':'Pause motion');toggle.querySelector('span').textContent=paused?'Play motion':'Pause motion';toggle.querySelector('[data-motion-pause]').toggleAttribute('hidden',paused);toggle.querySelector('[data-motion-play]').toggleAttribute('hidden',!paused);toggle.hidden=preference.matches;}
 toggle.addEventListener('click',()=>{paused=!paused;render()});preference.addEventListener('change',()=>{paused=preference.matches;render()});render();
}
