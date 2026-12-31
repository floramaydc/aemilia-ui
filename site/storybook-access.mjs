import{communityAccessMessage}from'./member-access.mjs';
// The members HTML is served only after the hosting session check. This flag is presentation, not authorization.
if(document.documentElement.dataset.aemiliaAudience!=='members'){
 const links=[...document.querySelectorAll('a')].filter(link=>{try{const url=new URL(link.href);return url.port==='5403'||/^\/(?:aemilia\/)?storybook(?:\/|$)/.test(url.pathname)}catch{return false}});
 const popover=document.createElement('div');popover.id='aemilia-storybook-access';popover.className='member-storybook-popover';popover.setAttribute('popover','auto');popover.setAttribute('role','dialog');popover.setAttribute('aria-label','Storybook access');
 const text=document.createElement('p');text.textContent=communityAccessMessage;
 const signIn=document.createElement('button');signIn.type='button';signIn.dataset.docsButton='secondary';signIn.textContent='Sign in';popover.append(text,signIn);document.body.append(popover);let anchor=null;
 for(const link of links){link.setAttribute('aria-haspopup','dialog');link.setAttribute('aria-controls',popover.id);link.setAttribute('aria-expanded','false')}
 function open(event){const link=event.target.closest('a');if(!links.includes(link))return;event.preventDefault();anchor=link;if(!popover.matches(':popover-open'))popover.showPopover();const box=link.getBoundingClientRect(),size=popover.getBoundingClientRect();popover.style.left=Math.max(16,Math.min(box.left,innerWidth-size.width-16))+'px';popover.style.top=(box.bottom+size.height+8<innerHeight-16?box.bottom+8:Math.max(16,box.top-size.height-8))+'px';link.setAttribute('aria-expanded','true');signIn.focus()}
 document.addEventListener('click',open,true);document.addEventListener('auxclick',open,true);
 popover.addEventListener('toggle',()=>{if(!popover.matches(':popover-open'))for(const link of links)link.setAttribute('aria-expanded','false')});
 popover.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();popover.hidePopover();anchor?.focus({preventScroll:true})}});
 popover.addEventListener('focusout',()=>queueMicrotask(()=>{if(popover.matches(':popover-open')&&!popover.contains(document.activeElement))popover.hidePopover()}));
 signIn.addEventListener('click',()=>{const destination=anchor?.getAttribute('href')||location.pathname;popover.hidePopover();const request=new CustomEvent('aemilia:request-sign-in',{cancelable:true,detail:{destination,returnFocus:anchor}});if(window.dispatchEvent(request))location.assign('/login/')});
}
