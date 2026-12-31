// Public page shells contain only a limited flattened excerpt. The host secures the full resource.
const notice=document.querySelector('.member-access-notice'),main=document.querySelector('.member-resource-page'),picture=document.querySelector('[data-resource-peek]');
if(notice&&main){
 const align=()=>{const r=main.getBoundingClientRect();notice.style.left=r.left+'px';notice.style.width=r.width+'px';main.style.setProperty('--access-notice-space',notice.offsetHeight+'px')};
 const resize=new ResizeObserver(align);resize.observe(main);resize.observe(notice);window.addEventListener('resize',align);align();
 function theme(){const key=document.documentElement.dataset.theme==='dark'?'dark':'light';picture.querySelector('source').srcset=picture.dataset[key+'Mobile'];picture.querySelector('img').src=picture.dataset[key+'Desktop']}
 const themes=new MutationObserver(theme);themes.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});theme();
 notice.querySelector('a').addEventListener('click',event=>{event.preventDefault();const trigger=event.currentTarget,request=new CustomEvent('aemilia:request-sign-in',{cancelable:true,detail:{destination:location.pathname,returnFocus:trigger}});if(window.dispatchEvent(request))location.assign(trigger.href)});
}
