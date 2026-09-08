(() => {
  const chapter=document.querySelector('.epilogue__chapter--memory');
  const section=document.querySelector('.epilogue__memory-sequence');
  if(!chapter || !section) return;
  const update=()=>{
    const rect=section.getBoundingClientRect();
    const vh=window.innerHeight||document.documentElement.clientHeight;
    const travel=Math.max(1, section.offsetHeight-vh);
    const progress=Math.max(0,Math.min(1,-rect.top/travel));
    chapter.classList.toggle('is-blueprint-handoff',progress>0.085);
  };
  let raf=0;
  const request=()=>{if(raf)return;raf=requestAnimationFrame(()=>{update();raf=0;});};
  addEventListener('scroll',request,{passive:true});
  addEventListener('resize',request);
  update();
})();
