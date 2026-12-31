const filter=document.querySelector('[data-color-filter]'),catalog=document.querySelector('[data-color-catalog]'),popup=document.querySelector('#color-popover')
let collection='all',limit=24,anchor=null,pinned=false,openTimer=0,closeTimer=0,ignoreFocusUntil=0
function closeColor(restore=false){
 clearTimeout(openTimer);clearTimeout(closeTimer)
 if(!popup?.matches(':popover-open'))return
 const previous=anchor;popup.hidePopover();previous?.setAttribute('aria-expanded','false');pinned=false;anchor=null
 if(restore&&previous?.isConnected){ignoreFocusUntil=performance.now()+350;previous.focus({preventScroll:true})}
}
function filterColors(){
 if(!catalog)return
 closeColor();const query=filter.value.trim().toLowerCase();let matches=0
 for(const record of catalog.querySelectorAll('[data-color-record]')){const match=record.dataset.colorSearch.includes(query)&&(collection==='all'||record.dataset.colorCollectionRecord===collection);record.hidden=!match||matches>=limit;if(match)matches++}
 document.querySelector('[data-color-results-heading]').textContent=({all:'All colors',central:'App tokens',local:'Feature colors',asset:'Artwork colors',toolbar:'Companion toolbar colors'})[collection]
 document.querySelector('[data-color-result]').textContent=matches?`Showing ${Math.min(matches,limit)} of ${matches} source records.`:'No colors match. Try a name, hex value or feature.'
 document.querySelector('[data-color-more]').hidden=matches<=limit
}
filter?.addEventListener('input',()=>{limit=24;filterColors()})
for(const button of document.querySelectorAll('[data-color-collection]'))button.addEventListener('click',()=>{collection=button.dataset.colorCollection;limit=24;for(const other of document.querySelectorAll('[data-color-collection]'))other.setAttribute('aria-pressed',String(other===button));filterColors()})
document.querySelector('[data-color-more]')?.addEventListener('click',()=>{limit+=24;filterColors()})
if(filter){const query=new URLSearchParams(location.search).get('q');if(query)filter.value=query;filterColors()}
function positionColor(){
 if(!anchor||!popup?.matches(':popover-open'))return
 const rect=anchor.getBoundingClientRect(),box=popup.getBoundingClientRect(),edge=12,gap=12,header=document.querySelector('.aemilia-header').getBoundingClientRect().bottom
 if(rect.bottom<header||rect.top>innerHeight){closeColor();return}
 let top=rect.bottom+gap;if(top+box.height>innerHeight-edge&&rect.top-box.height-gap>=header+edge)top=rect.top-box.height-gap
 top=Math.max(edge,Math.min(top,innerHeight-box.height-edge))
 popup.style.left=Math.max(edge,Math.min(rect.left+rect.width/2-box.width/2,innerWidth-box.width-edge))+'px';popup.style.top=top+'px'
}
function openColor(trigger,lock=false,keyboard=false){
 if(!popup)return
 clearTimeout(openTimer);clearTimeout(closeTimer)
 if(anchor!==trigger||!popup.matches(':popover-open')){
  if(pinned&&!lock)return
  const container=trigger.closest('[data-color-record],[data-palette-role]'),template=container?.querySelector('[data-color-template]');if(!template)return
  anchor?.setAttribute('aria-expanded','false');popup.replaceChildren(template.content.cloneNode(true));anchor=trigger;pinned=lock
  if(!popup.matches(':popover-open'))popup.showPopover({source:trigger})
  trigger.setAttribute('aria-expanded','true')
 }else if(lock)pinned=true
 positionColor();if(keyboard)popup.querySelector('[data-color-popover-close]')?.focus({preventScroll:true})
}
function scheduleClose(){clearTimeout(openTimer);clearTimeout(closeTimer);if(!pinned)closeTimer=setTimeout(()=>closeColor(),200)}
for(const trigger of document.querySelectorAll('[data-color-swatch],[data-color-inspect]')){
 trigger.setAttribute('aria-expanded','false')
 trigger.addEventListener('pointerenter',event=>{if(event.pointerType!=='mouse'||pinned)return;clearTimeout(closeTimer);clearTimeout(openTimer);openTimer=setTimeout(()=>openColor(trigger),180)})
 trigger.addEventListener('pointerleave',scheduleClose)
 trigger.addEventListener('focus',()=>{
  const rgb=getComputedStyle(trigger).backgroundColor.match(/[\d.]+/g)?.map(Number)||[255,255,255],lightness=(rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722)/255
  trigger.style.setProperty('--swatch-focus',lightness<.55?'#fff':'#0b1419')
  if(performance.now()>ignoreFocusUntil&&!pinned)openColor(trigger)
 })
 trigger.addEventListener('blur',event=>{if(!popup?.contains(event.relatedTarget))scheduleClose()})
 trigger.addEventListener('click',event=>{clearTimeout(openTimer);clearTimeout(closeTimer);if(anchor===trigger&&pinned){closeColor(true);return}openColor(trigger,true,event.detail===0)})
 trigger.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();openColor(trigger,true,true)}})
}
popup?.addEventListener('pointerenter',()=>{clearTimeout(openTimer);clearTimeout(closeTimer)})
popup?.addEventListener('pointerleave',scheduleClose)
popup?.addEventListener('click',event=>{
 if(event.target.closest('[data-color-popover-close]'))closeColor(true)
 const extra=event.target.closest('[data-color-extra]');if(extra){const content=popup.querySelector('[data-color-extra-content]');content.hidden=!content.hidden;extra.setAttribute('aria-expanded',String(!content.hidden));extra.textContent=content.hidden?'More token details':'Less token details';positionColor()}
})
popup?.addEventListener('toggle',event=>{if(event.newState==='closed'){anchor?.setAttribute('aria-expanded','false');pinned=false;anchor=null}})
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&popup?.matches(':popover-open')){event.preventDefault();closeColor(true)}})
document.addEventListener('pointerdown',event=>{if(popup?.matches(':popover-open')&&!popup.contains(event.target)&&!event.target.closest('[data-color-swatch],[data-color-inspect]'))closeColor()})
document.querySelector('.docs-content-scroll')?.addEventListener('scroll',positionColor,{passive:true})
window.addEventListener('resize',()=>closeColor())
