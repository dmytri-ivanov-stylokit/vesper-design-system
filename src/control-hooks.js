import React,{useEffect} from 'react';
export function useFormReset(ref,callback){
  const latest=React.useRef(callback);
  latest.current=callback;
  useEffect(()=>{
    const form=ref.current?.form;
    if(!form)return;
    let request;
    function reset(){request=requestAnimationFrame(()=>latest.current());}
    form.addEventListener('reset',reset);
    return()=>{form.removeEventListener('reset',reset);if(request)cancelAnimationFrame(request);};
  },[ref]);
}
export function useMenuPlacement(root,anchor,open,selector,{align='start',matchWidth=false,previewOpen=false,placement='auto'}={}){
 React.useLayoutEffect(()=>{
  if(!open||!root.current)return;
  const menu=root.current.querySelector(selector),trigger=anchor.current||root.current;
  if(!menu||!trigger)return;
  if(previewOpen){
   menu.style.position='absolute';
   menu.style.top='calc(100% + 8px)';
   menu.style.left=matchWidth?'-4px':'0';
   menu.style.right='auto';
   menu.dataset.placement='bottom';
   return;
  }
  if(placement==='bottom'){
   const previous=trigger.style.scrollMarginBottom;
   trigger.style.scrollMarginBottom=Math.min(menu.scrollHeight+16,Math.max(0,window.innerHeight-trigger.offsetHeight-88))+'px';
   trigger.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
   trigger.style.scrollMarginBottom=previous;
  }
  const viewport=window.visualViewport;
  let frame=0;
  function position(){
   const rect=trigger.getBoundingClientRect(),margin=8,gap=8;
   const left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0;
   const right=left+(viewport?.width||window.innerWidth),bottom=top+(viewport?.height||window.innerHeight);
   if(rect.bottom<=top||rect.top>=bottom||rect.right<=left||rect.left>=right){menu.style.visibility='hidden';return;}
   menu.style.visibility='';menu.style.position='fixed';menu.style.right='auto';menu.style.bottom='auto';menu.style.transform='none';
   menu.style.maxWidth=Math.max(0,right-left-margin*2)+'px';menu.style.minWidth=matchWidth?'0':'';
   if(matchWidth)menu.style.width=Math.min(rect.width+8,right-left-margin*2)+'px';
   const width=menu.getBoundingClientRect().width;
   const x=align==='end'&&!root.current.closest('.catalog-open-menu')?rect.right-width:rect.left-(matchWidth?4:0);
   const below=bottom-rect.bottom-gap-margin,above=rect.top-top-gap-margin;
   const height=menu.scrollHeight+menu.offsetHeight-menu.clientHeight,flip=placement!=='bottom'&&below<height&&above>below;
   const available=Math.max(0,flip?above:below);
   menu.style.maxHeight=available+'px';menu.style.overflowY='auto';
   menu.style.left=Math.round(Math.max(left+margin,Math.min(x,right-margin-width))*64)/64+'px';
   menu.style.top=Math.round((flip?Math.max(top+margin,rect.top-gap-menu.getBoundingClientRect().height):rect.bottom+gap)*64)/64+'px';
   menu.dataset.placement=flip?'top':'bottom';
  }
  const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(position)};
  position();window.addEventListener('resize',schedule);window.addEventListener('scroll',schedule,true);viewport?.addEventListener('resize',schedule);viewport?.addEventListener('scroll',schedule);
  const observer=new ResizeObserver(schedule);observer.observe(trigger);observer.observe(menu);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('resize',schedule);window.removeEventListener('scroll',schedule,true);viewport?.removeEventListener('resize',schedule);viewport?.removeEventListener('scroll',schedule)};
 },[root,anchor,open,selector,align,matchWidth,previewOpen,placement]);
}
