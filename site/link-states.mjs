// Remember activations in this documentation only; no browser-history access or requests.
const key='aemilia-opened-content-links',opened=new Set()
try{for(const href of JSON.parse(localStorage.getItem(key)||'[]'))if(typeof href==='string')opened.add(href)}catch{}
function destination(anchor){
 if(anchor.hasAttribute('download')||anchor.getAttribute('href')?.startsWith('#'))return null
 try{const url=new URL(anchor.href,location.href);if(!['http:','https:'].includes(url.protocol))return null;return url.origin+url.pathname+url.search}catch{return null}
}
function syncOpenedLinks(){
 for(const anchor of document.querySelectorAll('.docs-main a,.docs-nav a,.topic-summary a,.topic-summary-mobile a')){
  if(anchor.closest('.color-breadcrumbs'))continue
  const href=destination(anchor),current=anchor.hasAttribute('aria-current')||href===location.origin+location.pathname+location.search
  if(href&&!current&&opened.has(href))anchor.dataset.opened='true';else delete anchor.dataset.opened
 }
}
document.addEventListener('click',event=>{
 const anchor=event.target.closest('.docs-main a,.docs-nav a');if(!anchor||anchor.closest('.color-breadcrumbs'))return
 const href=destination(anchor);if(!href)return
 opened.delete(href);opened.add(href)
 try{localStorage.setItem(key,JSON.stringify([...opened].slice(-256)))}catch{}
 // Mark on the next view/pageshow; changing weight during activation would move the clicked line.
})
window.addEventListener('pageshow',syncOpenedLinks)
window.addEventListener('storage',event=>{if(event.key===key){opened.clear();try{for(const href of JSON.parse(event.newValue||'[]'))opened.add(href)}catch{}syncOpenedLinks()}})
syncOpenedLinks()
