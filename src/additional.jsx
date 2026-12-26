import React,{useState,useEffect,useRef,useId} from 'react';
import {Button,Icon,IconButton,CloseButton,Menu,TextInput,Tag} from './design-system.jsx';
import {useFormReset,useMenuPlacement} from './control-hooks.js';

function useValue(value,initial,onChange,ref){
 const [local,set]=useState(initial);
 useFormReset(ref,()=>set(initial));
 return [value===undefined?local:value,next=>{
  if(value===undefined)set(next);
  onChange?.(next);
 }];
}
const normalize=options=>options.map(o=>typeof o==='string'?{label:o,value:o}:o);
function move(items,current,key){
 const enabled=items.map((o,i)=>o.disabled?-1:i).filter(i=>i>=0);
 if(!enabled.length)return -1;
 if(key==='Home')return enabled[0];
 if(key==='End')return enabled.at(-1);
 const i=enabled.indexOf(current);
 return enabled[(i<0?(key==='ArrowUp'?enabled.length-1:0):i+(key==='ArrowUp'?-1:1)+enabled.length)%enabled.length];
}
function useScroll(open,id,index){
 useEffect(()=>{if(open&&index>=0)document.getElementById(id+'-'+index)?.scrollIntoView({block:'nearest'})},[open,id,index]);
}
function useOutside(root,open,close){
 useEffect(()=>{
  if(!open)return;
  const outside=e=>{if(!root.current?.contains(e.target))close()};
  document.addEventListener('pointerdown',outside);
  document.addEventListener('focusin',outside);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('focusin',outside)};
 },[open,close,root]);
}
export function Skeleton({lines=3,avatar=false,animated=true,label='Loading content'}){
 return <div className="vx-skeleton" role="status" aria-label={label} data-animated={animated}>
  {avatar&&<i/>}<div>{Array.from({length:Math.max(1,lines)},(_,i)=><i key={i}/>)}</div>
 </div>;
}
export function Spinner({size='md',label='Loading',showLabel=true,brand=false}){
 return <span className="vx-spinner" role="status" aria-label={label} data-brand={brand}>
  <Icon name="Loader" size={{sm:16,md:20,lg:24}[size]} className="lu-spin"/>{showLabel&&<span>{label}</span>}
 </span>;
}
export function EmptyState({title,description,icon='Folder',action}){
 return <div className="vx-empty">{icon&&<span><Icon name={icon} size={24}/></span>}
  <strong>{title}</strong>{description&&<p>{description}</p>}{action&&<div>{action}</div>}
 </div>;
}

// Native dialogs own focus and Escape. Inline panels are for embedded previews.
function Panel({kind,open,onClose,inline,title,side,children,footer}){
 const ref=useRef(null),id=useId();
 useEffect(()=>{
  const el=ref.current;
  if(inline||!el)return;
  if(open&&!el.open){
   el.showModal();
   el.querySelector('[role=combobox]')?.focus();
  }
  if(!open&&el.open)el.close();
 },[open,inline]);
 const Shell=inline?'section':'dialog';
 if(inline&&!open)return null;
 return <Shell ref={ref} className={'vx-panel vx-'+kind} data-inline={inline} data-side={side} aria-labelledby={id}
  onCancel={e=>{e.preventDefault();onClose?.()}} onClick={e=>{if(!inline&&e.target===ref.current)onClose?.()}}>
  <div className="vx-panel-inner">
   <div className="vx-head"><strong id={id}>{title}</strong>{onClose&&<CloseButton onClick={onClose}/>}</div>
   <div className="vx-panel-body">{children}</div>
   {footer&&<div className="vx-foot">{footer}</div>}
  </div>
 </Shell>;
}
export function Drawer({side='right',...props}){return <Panel {...props} kind="drawer" side={side}/>}
function Options({items,active,id,choose,setActive,selected=[],multiple=false,label,empty}){
 return <div id={id} role="listbox" aria-label={label} aria-multiselectable={multiple||undefined} className="vx-options">
  {!items.length&&<span role="status">{empty}</span>}
  {items.map((o,i)=><button id={id+'-'+i} type="button" key={o.value} role="option" tabIndex={-1}
   disabled={o.disabled} data-active={i===active} aria-selected={selected.includes(o.value)}
   onPointerMove={()=>{if(!o.disabled)setActive(i)}} onMouseDown={e=>e.preventDefault()} onClick={()=>choose(i)}>
   {o.icon&&<Icon name={o.icon} size={18}/>}<span>{o.label}</span>
   {selected.includes(o.value)?<Icon name="Check" size={16}/>:o.shortcut&&<kbd>{o.shortcut}</kbd>}
  </button>)}
 </div>;
}
export function CommandMenu({items,title='Commands',placeholder='Search commands',empty='No commands found',open,inline=false,onClose,onSelect}){
 const id=useId(),[query,search]=useState(''),[active,highlight]=useState(0);
 const matches=items.filter(o=>o.label.toLowerCase().includes(query.trim().toLowerCase()));
 const index=matches[active]&&!matches[active].disabled?active:move(matches,-1,'Home');
 useEffect(()=>{if(!open){search('');highlight(0)}},[open]);
 useScroll(open&&!inline,id,index);
 function run(i){
  const item=matches[i];
  if(!item||item.disabled)return;
  onClose?.();onSelect?.(item.value);item.onClick?.();
 }
 return <Panel kind="commands" {...{inline,open,onClose,title}}>
  <TextInput icon="Search" role="combobox" autoFocus={!inline} aria-label={placeholder} placeholder={placeholder}
   aria-controls={id} aria-expanded={true} aria-autocomplete="list" aria-activedescendant={index<0?undefined:id+'-'+index}
   value={query} onChange={e=>{search(e.target.value);highlight(0)}} onKeyDown={e=>{
    if(e.nativeEvent.isComposing)return;
    if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();highlight(move(matches,index,e.key))}
    if(e.key==='Enter'){e.preventDefault();run(index)}
    if(e.key==='Escape'&&inline)onClose?.();
   }}/>
  <Options items={matches} active={index} id={id} setActive={highlight} choose={run} label={title} empty={empty}/>
 </Panel>;
}
function Popup({label,children,items,onSelect,defaultOpen=false,open,onOpenChange,align='start',disabled=false,inline=false,title}){
 const root=useRef(null),trigger=useRef(null),anchor=useRef(null),id=useId();
 const [visible,set]=useValue(open,defaultOpen,onOpenChange,trigger);
 const shown=visible&&!disabled,context=!!items;
 const [point,setPoint]=useState(null);
 const dismiss=()=>set(false);
 const close=()=>{dismiss();trigger.current?.focus()};
 useOutside(root,shown&&!inline,dismiss);
 useMenuPlacement(root,point?anchor:trigger,shown&&!inline,'.vx-popup-body',{align});
 useEffect(()=>{
  if(!shown||inline)return;
  const body=root.current.querySelector('.vx-popup-body');
  (body.querySelector('button:not(:disabled),input:not(:disabled),a[href]')||body).focus({preventScroll:true});
 },[shown,inline,point]);
 const reveal=e=>{
  if(disabled)return;
  e.preventDefault();
  setPoint(e.type==='contextmenu'&&e.clientX?{left:e.clientX,top:e.clientY}:null);
  set(true);
 };
 return <div className="vx-popup" ref={root} data-inline={inline}
  onKeyDown={e=>{if(shown&&e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}}}>
  <Button variant="secondary" ref={trigger} disabled={disabled} aria-expanded={shown} aria-controls={shown?id:undefined}
   aria-haspopup={context?'menu':'dialog'} endIcon={context?'DotsHorizontal':'ChevronDown'}
   onClick={e=>shown?close():reveal(e)} onContextMenu={context?reveal:undefined}
   onKeyDown={e=>{if(context&&(e.key==='ContextMenu'||e.key==='F10'&&e.shiftKey||e.key==='ArrowDown'))reveal(e)}}>{label}</Button>
  {point&&<i ref={anchor} style={{position:'fixed',...point,width:1,height:1,pointerEvents:'none'}}/>}
  {shown&&(context?<Menu className="lu-menu vx-popup-body" id={id} aria-label={label} items={items}
    onSelect={value=>{close();onSelect?.(value)}}/>:
   <div id={id} className="vx-popup-body vx-popover" role="dialog" tabIndex={-1} aria-label={label}>
    {title&&<strong>{title}</strong>}{children}
   </div>)}
 </div>;
}
export function Popover(props){return <Popup {...props}/>}
export function ContextMenu({items,...props}){return <Popup {...props} items={items}/>}
function Picker({multiple=false,options,label,placeholder='Search options',value,defaultValue,onChange,disabled=false,error,hint,name,required=false,empty='No matches',defaultOpen=false,inline=false,open:controlledOpen,onOpenChange}){
 const root=useRef(null),input=useRef(null),id=useId();
 const [current,commit]=useValue(value,defaultValue??(multiple?[]:''),onChange,input);
 const [query,search]=useState(''),[open,expand]=useValue(controlledOpen,defaultOpen,onOpenChange,input),[active,highlight]=useState(-1);
 const selected=multiple?current:[current],entries=normalize(options);
 const matches=entries.filter(o=>o.label.toLowerCase().includes(query.trim().toLowerCase()));
 const shown=open&&!disabled;
 const close=()=>{expand(false);search('');highlight(-1)};
 useOutside(root,shown&&!inline,close);
 useMenuPlacement(root,root,shown&&!inline,'.vx-options',{matchWidth:true});
 useScroll(shown&&!inline,id,active);
 useEffect(()=>{if(!shown){search('');highlight(-1)}},[shown]);
 useFormReset(input,close);
 useEffect(()=>{
  input.current?.setCustomValidity(required&&!selected.some(Boolean)?'Choose an option from the list.':'');
 },[required,current]);
 function choose(i){
  const o=matches[i];
  if(!o||o.disabled)return;
  if(multiple){
   commit(current.includes(o.value)?current.filter(v=>v!==o.value):[...current,o.value]);
   search('');highlight(entries.indexOf(o));input.current?.focus();
  }else{commit(o.value);close()}
 }
 const display=multiple?'':entries.find(o=>o.value===current)?.label||'';
 return <div className="vx-picker" ref={root} data-inline={inline}>
  <TextInput ref={input} label={label} icon="Search" endIcon="ChevronDown" disabled={disabled} error={error} hint={hint}
   aria-required={required} role="combobox" aria-expanded={shown}
   aria-controls={shown?id:undefined} aria-autocomplete="list" autoComplete="off"
   aria-activedescendant={shown&&matches[active]?id+'-'+active:undefined}
   placeholder={placeholder} value={shown?query:display}
   onClick={()=>expand(true)} onFocus={e=>e.target.select()} onChange={e=>{const text=e.target.value;search(text);expand(true);
    highlight(move(entries.filter(o=>o.label.toLowerCase().includes(text.trim().toLowerCase())),-1,'Home'))}}
   onKeyDown={e=>{
    if(e.nativeEvent.isComposing)return;
    if(e.key==='Escape'&&shown){e.stopPropagation();e.preventDefault();close()}
    if(e.key==='Tab'&&shown)close();
    if(['ArrowDown','ArrowUp'].includes(e.key)||shown&&['Home','End'].includes(e.key)){
     e.preventDefault();expand(true);highlight(move(matches,active,e.key));
    }
    if(e.key==='Enter'&&shown){e.preventDefault();choose(active)}
    if(e.key==='Backspace'&&multiple&&!query&&current.length)commit(current.slice(0,-1));
   }}/>
  {multiple&&current.length>0&&<div className="vx-tags">{current.map(v=><Tag key={v} size="sm"
   removeLabel={'Remove '+v} onRemove={disabled?undefined:()=>commit(current.filter(n=>n!==v))}>
   {entries.find(o=>o.value===v)?.label||v}</Tag>)}</div>}
  {name&&selected.map(v=><input key={v} type="hidden" name={name} value={v} disabled={disabled}/>)}
  {shown&&<Options items={matches} {...{active,id,choose,label,empty,multiple,selected}} setActive={highlight}/>}
 </div>;
}
export function Combobox(props){return <Picker {...props}/>}
export function MultiSelect(props){return <Picker {...props} multiple/>}
export function NumberInput({label,min,max,step=1,value,defaultValue,onChange,disabled=false,name,error,hint,required}){
 const ref=useRef(null);
 const [amount,commit]=useValue(value,defaultValue??null,onChange,ref);
 function adjust(direction){
  const el=ref.current;
  if(direction>0)el.stepUp();else el.stepDown();
  if(Number.isFinite(el.valueAsNumber))commit(el.valueAsNumber);
 }
 return <div className="vx-number">
  <TextInput ref={ref} type="number" {...{min,max,step,disabled,label,name,error,hint,required}} value={amount??''}
   onChange={e=>commit(e.target.value===''?null:e.target.valueAsNumber)}
   suffix={<>
    <IconButton icon="Minus" size="sm" variant="ghost-secondary" label={'Decrease '+label} disabled={disabled||amount!=null&&amount<=min} onClick={()=>adjust(-1)}/>
    <IconButton icon="Plus" size="sm" variant="ghost-secondary" label={'Increase '+label} disabled={disabled||amount!=null&&amount>=max} onClick={()=>adjust(1)}/>
   </>}/>
 </div>;
}
export function OTPInput({label='Verification code',length=6,value,defaultValue='',onChange,onComplete,disabled=false,masked=false,name,hint,error,required}){
 const ref=useRef(null),id=useId();
 const [code,commit]=useValue(value,defaultValue,onChange,ref);
 const [cursor,setCursor]=useState(0);
 const clean=text=>String(text).replace(/[^0-9]/g,'').slice(0,length);
 const digits=clean(code);
 function update(text){
  const next=clean(text);
  commit(next);setCursor(next.length);
  if(next.length===length&&next!==digits)onComplete?.(next);
 }
 return <div className="vx-otp lu-field" data-disabled={disabled}>
  <label htmlFor={id} className="lu-field-label" onClick={e=>e.preventDefault()}>{label}</label>
  <div className="vx-digits" style={{maxWidth:(length*48+(length-1)*8)+'px'}}>
   <input id={id} ref={ref} {...{disabled,name,required}} value={digits} type={masked?'password':'text'} inputMode="numeric"
    autoComplete="one-time-code" pattern={'[0-9]{'+length+'}'} aria-invalid={!!error} aria-describedby={hint||error?id+'-hint':undefined}
    onSelect={e=>setCursor(e.currentTarget.selectionStart)} onChange={e=>update(e.target.value)}
    onClick={e=>{
     const box=e.target.getBoundingClientRect();
     const i=Math.min(Math.floor((e.clientX-box.left)/box.width*length),digits.length);
     e.target.setSelectionRange(i,i+1);setCursor(i);
    }}
    onPaste={e=>{e.preventDefault();update(e.clipboardData.getData('text'))}}/>
   {Array.from({length},(_,i)=><span key={i} aria-hidden="true" data-current={i===Math.min(cursor,length-1)}>{masked&&digits[i]?'•':digits[i]}</span>)}
  </div>
  {(hint||error)&&<span className="lu-field-hint" id={id+'-hint'} data-error={!!error}>{error||hint}</span>}
 </div>;
}
export function Slider({label,min=0,max=100,step=1,value,defaultValue,onChange,disabled=false,showValue=true,suffix='',name}){
 const ref=useRef(null),id=useId();
 const [amount,commit]=useValue(value,defaultValue??min,onChange,ref);
 const shown=Math.max(min,Math.min(amount,max));
 return <div className="vx-slider" data-disabled={disabled}>
  <div className="vx-head"><label htmlFor={id} onClick={e=>e.preventDefault()}>{label}</label>{showValue&&<output htmlFor={id}>{shown}{suffix}</output>}</div>
  <input type="range" id={id} ref={ref} {...{min,max,step,disabled,name}} value={shown} aria-valuetext={shown+suffix}
   style={{'--vx-level':(shown-min)/Math.max(max-min,Number.EPSILON)*100+'%'}} onChange={e=>commit(e.target.valueAsNumber)}/>
 </div>;
}
export function SegmentedControl({label,options,value,defaultValue,onChange,disabled=false,name,fullWidth=false}){
 const ref=useRef(null),id=useId(),items=normalize(options);
 const [selected,commit]=useValue(value,defaultValue??items.find(o=>!o.disabled)?.value,onChange,ref);
 return <div role="radiogroup" aria-label={label} className="vx-segments" data-full={fullWidth}>
  {items.map((o,i)=><label key={o.value}>
   <input ref={i===0?ref:null} type="radio" name={name||id} disabled={disabled||o.disabled} value={o.value} checked={selected===o.value} onChange={()=>commit(o.value)}/>
   <span>{o.icon&&<Icon name={o.icon} size={16}/>}{o.label}</span>
  </label>)}
 </div>;
}
const twoDigits=n=>String(n).padStart(2,'0');
function timeSeconds(text){
 if(!/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(text))return null;
 const [h,m,s=0]=text.split(':').map(Number);
 return h*3600+m*60+s;
}
const timeUnits=[3600,60,1];
const timePart=(seconds,index)=>Math.floor(seconds/timeUnits[index])%(index?60:24);
export function TimePicker({label='Time',value,defaultValue='',onChange,name,disabled,min,max,step=60,hint,error,required}){
 const root=useRef(null),input=useRef(null),menu=useRef(null),id=useId();
 const [time,commit]=useValue(value,defaultValue,onChange,input);
 const [draft,setDraft]=useState(null),[expanded,setExpanded]=useState(false);
 const open=expanded&&!disabled;
 const low=timeSeconds(min)??0,high=timeSeconds(max)??86399;
 const interval=step>0?Math.max(1,Math.round(step)):60;
 const seconds=interval%60!==0||low%60!==0||time?.length===8;
 const units=seconds?timeUnits:timeUnits.slice(0,2);
 const format=n=>units.map((_,i)=>twoDigits(timePart(n,i))).join(':');
 const current=timeSeconds(time);
 const close=()=>setExpanded(false);
 useOutside(root,open,close);
 const anchor=useRef(null);
 React.useLayoutEffect(()=>{anchor.current=input.current.closest('.lu-input-wrap')},[]);
 useMenuPlacement(root,anchor,open,'.vx-time-menu');
 useFormReset(input,()=>{setDraft(null);close()});
 useEffect(()=>{if(disabled){setDraft(null);close()}},[disabled]);
 // Find a valid time within the chosen hour, minute or second, including overnight ranges.
 function option(index,part){
  const base=current??low,unit=timeUnits[index];
  const start=base-base%(unit*(index?60:24))+part*unit;
  const preferred=start+base%unit;
  const ranges=low<=high?[[low,high]]:[[0,high],[low,86399]];
  for(const [a,b] of ranges){
   const first=Math.ceil((Math.max(start,a)-low)/interval);
   const last=Math.floor((Math.min(start+unit-1,b)-low)/interval);
   if(first<=last)return low+interval*Math.max(first,Math.min(last,Math.round((preferred-low)/interval)));
  }
  return null;
 }
 const valid=n=>n!==null&&(low<=high?n>=low&&n<=high:n>=low||n<=high)&&(n-low)%interval===0;
 const edit=draft??time;
 const invalid=!!edit&&!valid(timeSeconds(edit));
 const editing=draft!==null;
 React.useLayoutEffect(()=>{if(editing&&document.activeElement===input.current)input.current.select()},[editing]);
 React.useLayoutEffect(()=>{
  input.current.setCustomValidity(invalid?'Enter a valid time in '+(seconds?'HH:mm:ss':'HH:mm')+' format.':'');
 },[invalid,seconds]);
 React.useLayoutEffect(()=>{
  if(!open)return;
  for(const column of menu.current.querySelectorAll('[role=group]')){
   const item=column.querySelector('[aria-pressed=true]');
   if(item)column.scrollTop=item.offsetTop-(column.clientHeight-item.offsetHeight)/2;
  }
 },[open,current]);
 function finish(){close();input.current.focus()}
 const display=current===null?'':new Date(2000,0,1,0,0,current).toLocaleTimeString(undefined,{
  hour:'2-digit',minute:'2-digit',second:seconds?'2-digit':undefined
 });
 return <div className="vx-time" ref={root}
  onClick={e=>{if(!disabled&&e.target.closest('.lu-input-wrap')){input.current.focus();setExpanded(true)}}}
  onKeyDown={e=>{if(open&&e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}}}
  onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))close()}}>
  <TextInput ref={input} endIcon="Clock" {...{label,disabled,hint,error,required}}
   autoComplete="off" placeholder={seconds?'HH:mm:ss':'HH:mm'} value={draft??display}
   aria-haspopup="dialog" aria-controls={open?id:undefined}
   aria-invalid={invalid||!!error}
   onFocus={()=>setDraft(time)} onBlur={()=>{if(!invalid)setDraft(null)}}
   onKeyDown={e=>{
    if(e.key==='ArrowDown'){e.preventDefault();setExpanded(true);
     requestAnimationFrame(()=>menu.current?.querySelector('[aria-pressed=true],button:not(:disabled)')?.focus())}
    if(e.key==='Enter'&&open){e.preventDefault();finish()}
   }}
   onChange={e=>{
    const next=e.target.value;
    setDraft(next);
    if(!next||valid(timeSeconds(next)))commit(next);
   }}/>
  {name&&<input type="hidden" name={name} disabled={disabled} value={time}/>}
  {open&&<div className="vx-time-menu vx-options" role="dialog" aria-label="Choose time" id={id} ref={menu}>
   <div className="vx-time-columns">{units.map((_,index)=>{
    const title=['Hour','Minute','Second'][index];
    return <div key={title}><strong>{title}</strong><div role="group" aria-label={title}>
     {Array.from({length:index?60:24},(_,part)=>{
      const next=option(index,part);
      if(next===null)return null;
      const active=current!==null&&timePart(current,index)===part;
      return <button key={part} type="button" aria-pressed={active}
       tabIndex={active||(current===null&&part===timePart(low,index))?0:-1}
       onKeyDown={e=>{
        const btn=e.currentTarget;
        const target={ArrowDown:btn.nextElementSibling,ArrowUp:btn.previousElementSibling,
         Home:btn.parentElement.firstElementChild,End:btn.parentElement.lastElementChild}[e.key];
        if(target){e.preventDefault();target.focus()}
       }}
       onClick={()=>{setDraft(null);commit(format(next))}}>{twoDigits(part)}</button>
     })}
    </div></div>
   })}</div>
   <div className="vx-time-actions"><Button size="sm" onClick={finish}>Done</Button></div>
  </div>}
 </div>;
}
