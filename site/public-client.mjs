import './public-foundations.mjs'
import './storybook-access.mjs'
import './link-states.mjs'
import './color-palette.mjs'
import './control-behavior.mjs'
const themeButton=document.querySelector('[data-theme-toggle]')
const appearanceKey='toybox-website-appearance',systemAppearance=matchMedia('(prefers-color-scheme: dark)')
let theme='light',preference=null
try{const saved=localStorage.getItem(appearanceKey);if(['light','dark'].includes(saved))preference=saved}catch{}
function setTheme(value){theme=value;document.documentElement.dataset.theme=value;for(const button of document.querySelectorAll('[data-theme-toggle]')){button.dataset.currentTheme=value;button.setAttribute('aria-label','Switch to '+(value==='dark'?'light':'dark')+' mode');button.title=button.getAttribute('aria-label')}}
setTheme(preference||(systemAppearance.matches?'dark':'light'))
themeButton?.addEventListener('click',()=>{preference=theme==='dark'?'light':'dark';setTheme(preference);try{localStorage.setItem(appearanceKey,preference)}catch{}})
systemAppearance.addEventListener('change',event=>{if(!preference){setTheme(event.matches?'dark':'light');syncStoryTheme()}})
window.addEventListener('storage',event=>{if(event.key===appearanceKey||event.key===null){preference=['light','dark'].includes(event.newValue)?event.newValue:null;setTheme(preference||(systemAppearance.matches?'dark':'light'));syncStoryTheme()}})
const search=document.querySelector('[data-pattern-search]'),category=document.querySelector('[data-pattern-category]')
function filterPatterns(){let visible=0;for(const row of document.querySelectorAll('[data-pattern-row]')){const match=(!search?.value||row.textContent.toLowerCase().includes(search.value.toLowerCase()))&&(!category?.value||row.dataset.category===category.value);row.hidden=!match;if(match)visible++}const count=document.querySelector('[data-pattern-count]');if(count)count.textContent=visible+' patterns shown'}
search?.addEventListener('input',filterPatterns);category?.addEventListener('change',filterPatterns)
const state=document.querySelector('[data-history-state]'),demo=document.querySelector('[data-history-demo]'),announcement=document.querySelector('[data-demo-status]')
const records='<ul class="sample-records"><li><strong>Draft review</strong><span>Sample record</span></li><li><strong>Navigation update</strong><span>Sample record</span></li></ul>'
function renderHistory(value){if(!demo)return
 if(value==='empty')demo.innerHTML='<p>No versions yet. This read completed successfully.</p>'
 else if(value==='ready')demo.innerHTML=records
 else{const retained=value==='refresh-error';demo.innerHTML='<div class="sample-notice" data-tone="warning"><p>Version history couldn’t be '+(retained?'refreshed':'loaded')+'.</p><button type="button" data-history-retry data-docs-button="secondary">Try again</button></div>'+(retained?records:'')}
 if(announcement)announcement.textContent=''
}
state?.addEventListener('change',()=>renderHistory(state.value))
demo?.addEventListener('click',event=>{if(!event.target.closest('[data-history-retry]'))return;state.value='ready';renderHistory('ready');announcement.textContent='The simulated read succeeded. Two sample versions are now shown.'})
const trigger=document.querySelector('[data-menu-trigger]'),menu=document.querySelector('#sample-object-menu')
function closeMenu(returnFocus=false){if(!menu||!trigger)return;menu.hidden=true;trigger.setAttribute('aria-expanded','false');if(returnFocus)trigger.focus()}
trigger?.addEventListener('click',()=>{const opening=menu.hidden;menu.hidden=!opening;trigger.setAttribute('aria-expanded',String(opening));if(opening)menu.querySelector('button')?.focus()})
menu?.addEventListener('click',event=>{const item=event.target.closest('[role="menuitem"]');if(!item)return;document.querySelector('[data-menu-status]').textContent=item.textContent+' selected in the sample only.';closeMenu(true)})
document.addEventListener('click',event=>{if(menu&&!menu.hidden&&!event.target.closest('.menu-example'))closeMenu()})
document.addEventListener('keydown',event=>{if(!menu||menu.hidden)return;const items=[...menu.querySelectorAll('button')];const index=items.indexOf(document.activeElement);if(event.key==='Escape'){event.preventDefault();closeMenu(true)}if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length;items[next].focus()}if(event.key==='Tab')closeMenu(true)})

const componentSearch=document.querySelector('[data-component-search]'),railScroll=document.querySelector('.rail-scroll'),navigation=document.querySelector('#docs-navigation')
const railKey='aemilia-navigation-state:'+document.documentElement.dataset.package,railGroups=[...document.querySelectorAll('[data-rail-group]')]
let railState={groups:{},scrollTop:0},searching=false,preSearchScroll=0
try{const saved=JSON.parse(sessionStorage.getItem(railKey));if(saved&&typeof saved==='object')railState={groups:saved.groups||{},scrollTop:Number(saved.scrollTop)||0}}catch{}
for(const group of railGroups)if(typeof railState.groups[group.dataset.railGroup]==='boolean')group.open=railState.groups[group.dataset.railGroup]
for(const active of navigation.querySelectorAll(':is([aria-current=page],[aria-current=location])'))for(let group=active.closest('details');group;group=group.parentElement.closest('details')){group.open=true;railState.groups[group.dataset.railGroup]=true}
function saveRail(){try{sessionStorage.setItem(railKey,JSON.stringify(railState))}catch{}}
for(const group of railGroups){if(!(group.dataset.railGroup in railState.groups))railState.groups[group.dataset.railGroup]=group.open;group.addEventListener('toggle',()=>{if(!componentSearch.value){railState.groups[group.dataset.railGroup]=group.open;saveRail()}})}
if(railScroll)railScroll.scrollTop=railState.scrollTop
function revealCurrentNavigation(){const current=navigation?.querySelector(':is([aria-current=page],[aria-current=location])');if(!current||!railScroll)return;const item=current.getBoundingClientRect(),frame=railScroll.getBoundingClientRect();if(!frame.height)return;if(item.top<frame.top)railScroll.scrollTop-=frame.top-item.top;else if(item.bottom>frame.bottom)railScroll.scrollTop+=item.bottom-frame.bottom}
revealCurrentNavigation();document.fonts.ready.then(revealCurrentNavigation)
railScroll?.addEventListener('scroll',()=>{if(!searching){railState.scrollTop=railScroll.scrollTop;saveRail()}},{passive:true})
function filterComponents(){const query=componentSearch.value.trim().toLowerCase();if(query&&!searching){preSearchScroll=railScroll.scrollTop;for(const group of railGroups)railState.groups[group.dataset.railGroup]=group.open;saveRail();railScroll.scrollTop=0}let count=0
 for(const row of document.querySelectorAll('[data-component-row],[data-nav-row]')){const visible=(row.textContent+' '+(row.dataset.componentKeywords||'')).toLowerCase().includes(query);row.hidden=!visible;if(visible)count++}
 for(const group of railGroups){if(!group.hasAttribute('data-component-group')&&!group.hasAttribute('data-component-container')&&!group.hasAttribute('data-nav-group')){group.hidden=Boolean(query);continue}const matches=[...group.querySelectorAll('[data-component-row],[data-nav-row]')].some(row=>!row.hidden);group.hidden=Boolean(query)&&!matches;group.open=query?matches:railState.groups[group.dataset.railGroup]}
 document.querySelector('[data-component-empty]').hidden=count!==0
 if(!query&&searching)railScroll.scrollTop=preSearchScroll;searching=Boolean(query)
}
componentSearch?.addEventListener('input',filterComponents)
const navOverlay=document.querySelector('.docs-nav-overlay'),navSlot=document.querySelector('[data-docs-nav-slot]'),navTrigger=document.querySelector('.docs-menu-toggle'),navHome=navigation?.parentElement,navNext=navigation?.nextElementSibling
function restoreNavigation(){if(navigation&&navHome)navHome.insertBefore(navigation,navNext);navTrigger?.setAttribute('aria-expanded','false')}
function closeNavigation(){navOverlay?.close();restoreNavigation()}
navTrigger?.addEventListener('click',()=>{navSlot.append(navigation);navOverlay.showModal();navTrigger.setAttribute('aria-expanded','true');componentSearch.focus();revealCurrentNavigation()})
navOverlay?.querySelector('[data-docs-nav-close]')?.addEventListener('click',closeNavigation)
navOverlay?.addEventListener('close',restoreNavigation)
navOverlay?.addEventListener('cancel',event=>{event.preventDefault();closeNavigation()})
navOverlay?.addEventListener('click',event=>{if(event.target===navOverlay){const r=navOverlay.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeNavigation()}})
matchMedia('(min-width:900px)').addEventListener('change',event=>{if(event.matches&&navOverlay?.open)closeNavigation()})

function syncStoryTheme(){for(const image of document.querySelectorAll('[data-light-src]'))image.src=theme==='dark'?image.dataset.darkSrc:image.dataset.lightSrc;for(const frame of document.querySelectorAll('[data-story-id]')){const url=new URL(frame.src);url.searchParams.set('globals','theme:'+theme);if(frame.src!==url.href)frame.src=url.href}}
themeButton?.addEventListener('click',syncStoryTheme)
syncStoryTheme()
window.addEventListener('message',event=>{if(event.origin!==location.origin||event.data?.type!=='aemilia:example-size')return;const height=Number(event.data.height);if(!Number.isFinite(height)||height<20||height>12000)return;for(const frame of document.querySelectorAll('[data-story-id]'))if(frame.contentWindow===event.source){if(!frame.getClientRects().length)continue;if(frame.dataset.previewReserved&&document.activeElement!==frame){frame.dataset.previewOverflow=String(height>parseFloat(getComputedStyle(frame).height)+1);continue}frame.style.height=Math.ceil(height)+'px'}})

const iconSearch=document.querySelector('[data-icon-search]');iconSearch?.addEventListener('input',()=>{let count=0;for(const row of document.querySelectorAll('[data-icon-row]')){row.hidden=!row.dataset.name.includes(iconSearch.value.trim().toLowerCase());if(!row.hidden)count++}document.querySelector('[data-icon-count]').textContent=count+' icons';const empty=document.querySelector('[data-icon-empty]');if(empty)empty.hidden=count!==0})

// Section navigation follows the article's scroll region, including explicitly labelled preview chapters.
const articleScroll=document.querySelector('.docs-content-scroll'),topicLinks=[...document.querySelectorAll('[data-topic-link]')]
const topicItems=[...new Map(topicLinks.map(link=>[link.dataset.topicLink,{id:link.dataset.topicLink,frame:link.dataset.topicFrame,section:link.dataset.topicSection}])).values()]
const chapterOffsets=new Map(),mobileTopics=document.querySelector('.topic-summary-mobile');let topicTick=false,pendingTopic=decodeURIComponent(location.hash.slice(1))
function chapterFrame(item){return [...document.querySelectorAll('[data-story-id]')].find(frame=>frame.dataset.storyId===item.frame)}
function topicPosition(item){if(item.id==='main')return 0;const root=articleScroll.getBoundingClientRect();if(item.frame){const frame=chapterFrame(item),offset=chapterOffsets.get(item.frame+':'+item.section);return frame&&offset!==undefined?frame.getBoundingClientRect().top-root.top+articleScroll.scrollTop+offset:null}const node=document.getElementById(item.id);return node&&!node.closest('[hidden]')?node.getBoundingClientRect().top-root.top+articleScroll.scrollTop:null}
function markTopic(id){for(const link of topicLinks)if(link.dataset.topicLink===id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}
function updateTopic(){topicTick=false;if(!topicItems.length)return;let current=topicItems[0];for(const item of topicItems){const top=topicPosition(item);if(top!==null&&top<=articleScroll.scrollTop+36)current=item}if(articleScroll.scrollHeight>articleScroll.clientHeight+2&&articleScroll.scrollHeight-articleScroll.clientHeight-articleScroll.scrollTop<=2)current=[...topicItems].reverse().find(item=>topicPosition(item)!==null)||current;markTopic(current.id)}
function queueTopic(){if(!topicTick&&topicItems.length){topicTick=true;requestAnimationFrame(updateTopic)}}
function jumpTopic(id,focus=false){const item=topicItems.find(x=>x.id===id);if(!item)return;const top=topicPosition(item);if(top===null){pendingTopic=id;return}pendingTopic='';articleScroll.scrollTo({top:Math.max(0,top-(id==='main'?0:24)),behavior:'auto'});if(focus){if(item.frame)chapterFrame(item)?.contentWindow.postMessage({type:'aemilia:focus-section',section:item.section},location.origin);else{const root=document.getElementById(id),heading=id==='main'?root?.querySelector('h1'):root?.querySelector('h2,h3');const target=heading||root;if(target){target.tabIndex=-1;target.classList.add('topic-heading');target.focus({preventScroll:true})}}}markTopic(id)}
for(const link of topicLinks)link.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();const id=link.dataset.topicLink;if(mobileTopics)mobileTopics.open=false;if(location.hash.slice(1)!==id)history.pushState(null,'','#'+encodeURIComponent(id));jumpTopic(id,true)})
articleScroll?.addEventListener('scroll',queueTopic,{passive:true})
window.addEventListener('popstate',()=>jumpTopic(decodeURIComponent(location.hash.slice(1))||'main'))
window.addEventListener('hashchange',()=>jumpTopic(decodeURIComponent(location.hash.slice(1))||'main'))
window.addEventListener('message',event=>{if(event.origin!==location.origin||event.data?.type!=='aemilia:example-size'||!Array.isArray(event.data.sections))return;for(const item of topicItems.filter(x=>x.frame)){const frame=chapterFrame(item);if(!frame||frame.contentWindow!==event.source)continue;const section=event.data.sections.find(x=>x.id===item.section);if(section&&Number.isFinite(section.offset)&&section.offset>=0&&section.offset<=12000)chapterOffsets.set(item.frame+':'+item.section,section.offset)}if(pendingTopic)jumpTopic(pendingTopic);queueTopic()})
document.addEventListener('click',event=>{if(mobileTopics?.open&&!mobileTopics.contains(event.target))mobileTopics.open=false})
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobileTopics?.open){event.preventDefault();mobileTopics.open=false;mobileTopics.querySelector('summary').focus()}})
mobileTopics?.addEventListener('focusout',event=>{if(event.relatedTarget&&!mobileTopics.contains(event.relatedTarget))mobileTopics.open=false})
if(pendingTopic)document.fonts.ready.then(()=>jumpTopic(pendingTopic));queueTopic()

// The structural header edge appears only when content has passed underneath it.
const shellHeader=document.querySelector(".aemilia-header")
function syncScrollEdge(){if(shellHeader)shellHeader.dataset.scrolled=String((articleScroll?.scrollTop||0)>0)}
articleScroll?.addEventListener("scroll",syncScrollEdge,{passive:true});syncScrollEdge()


window.addEventListener('pagehide',()=>{if(!searching){for(const group of railGroups)railState.groups[group.dataset.railGroup]=group.open;if(railScroll)railState.scrollTop=railScroll.scrollTop;saveRail()}})
