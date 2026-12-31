// Search consumers retain their existing input handlers and filtering/navigation state.
for(const box of document.querySelectorAll('[data-docs-searchbox]')){
 const input=box.querySelector('input'),clear=box.querySelector('[data-docs-search-clear]')
 const sync=()=>{clear.hidden=!input.value||input.disabled;box.dataset.disabled=String(input.disabled)}
 const reset=()=>{input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus()}
 input.addEventListener('input',sync);input.addEventListener('search',sync)
 input.addEventListener('keydown',event=>{if(event.key==='Escape'&&input.value&&!event.isComposing){event.preventDefault();event.stopPropagation();reset()}})
 clear.addEventListener('click',reset);sync()
}
for(const group of document.querySelectorAll('[data-docs-segmented]'))group.addEventListener('keydown',event=>{
 if(event.defaultPrevented)return
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return
 const items=[...group.querySelectorAll(':scope>a,:scope>button:not(:disabled)')],current=items.indexOf(event.target);if(current<0)return
 event.preventDefault();const index=event.key==='Home'?0:event.key==='End'?items.length-1:(current+(event.key==='ArrowLeft'?-1:1)+items.length)%items.length;items[index]?.focus()
})
