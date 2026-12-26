import {useFormReset,useMenuPlacement} from './control-hooks.js';
import React, { createContext, forwardRef, useContext, useEffect, useId, useState } from 'react';
import stylokitIcons from '../public/vendor/stylokit/icons.json';
import typography from './typography.json';
import variants from './variants.json';
import {layouts as tagLayouts,removeIcon as tagRemoveIcon} from './tag-layout.json';
import {shapes as navigationShapes,stepLayouts,toastLayouts} from './navigation-details.json';
import extendedDetails from './extended-details.json';

const ThemeContext = /* @__PURE__ */ createContext({ theme: 'Light', corner: 'Rounded' });
export function DesignSystemProvider({ theme = 'Light', corner = 'Rounded', children, className = '', ...props }) {
  const activeTheme=theme==='Darkest'?'Dark':theme;
  return <ThemeContext.Provider value={{ theme:activeTheme, corner }}><div className={'lumina-theme ' + className} data-lumina-theme={activeTheme} data-lumina-corner={corner} {...props}>{children}</div></ThemeContext.Provider>;
}
export function useDesignSystem() { return useContext(ThemeContext); }
export const radiusTokens=['none','2xs','xs','sm','md','lg','xl','2xl','3xl','4xl','5xl','6xl','7xl','full'];
export function RadiusScope({radius,children}){
 if(!radiusTokens.includes(radius))return children;
 return <div className="lu-radius-scope" style={{'--lu-custom-radius':'calc(var(--vesper-radius-'+radius+') * 1px)'}}>{children}</div>;
}
const icons=/* @__PURE__ */ (()=>({...stylokitIcons,DotsHorizontal:{
 ...stylokitIcons.CircleDotsHorizontal,
 // Keep the original StyloKit dot strokes and omit the enclosing circle for compact dropdowns.
 svg:stylokitIcons.CircleDotsHorizontal.svg.replace(/(M8 12H8\.01)M[^"]+/,'$1')
}}))();
export const iconNames = /* @__PURE__ */ Object.keys(icons);
export const iconData = icons;
export function Icon({ name, size = 20, className = '', title, ...props }) {
  const icon = icons[name];
  if (!icon) return null;
  return <span className={'lu-icon ' + className} style={{ width: size, height: size }} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} {...props} dangerouslySetInnerHTML={{ __html: icon.svg }}/>;
}
const cx = (...values) => values.filter(Boolean).join(' ');
function SourceGlyph({name,size=20,className,...props}){
 const icon=navigationShapes[name]||extendedDetails.shapes[name];
 if(!icon)return null;
 return <svg className={className} width={size} height={size} viewBox={icon.viewBox} aria-hidden="true" focusable="false" {...props}>{(icon.parts||[icon]).map((part,i)=><g key={i} transform={part.transform} fill={part.fill||'currentColor'}>{part.paths.map((path,index)=><path key={index} d={path.d} fillRule={path.fillRule}/>)}</g>)}</svg>;
}
export const CloseButton=/* @__PURE__ */ forwardRef(function CloseButton({color='gray',label='Dismiss',className,type='button',...props},ref){
 return <button type={type} ref={ref} aria-label={label} data-color={color} className={cx('lu-close-button',className)} {...props}><Icon name="XAlphabet" size={20}/></button>;
});

export const textStyles = typography;
export const componentVariants = variants;
export {stepLayouts,toastLayouts,tagLayouts};

export function Text({ as, variant = 'body-sm', className, children, ...props }) {
  const key = variant.toLowerCase().replaceAll(' | ','-').replaceAll(' ','-');
  const Component = as || (key.startsWith('heading-') ? 'h2' : 'span');
  return <Component className={cx('lu-text', className)} data-text-style={key} {...props}>{children}</Component>;
}
export function Heading({ size = '2xl', as = 'h2', ...props }) { return <Text as={as} variant={'heading-' + size} {...props}/>; }
export function Paragraph({size='md',emphasis,as='p',...props}){
 return <Text as={as} variant={'paragraph-'+size+(emphasis==='medium'?'-medium':'')} {...props}/>;
}
export function Body({ size = 'sm', emphasis, as = 'p', ...props }) { return <Text as={as} variant={'body-' + size + (emphasis ? '-' + emphasis : '')} {...props}/>; }
const compactIconSize = {xs:12,sm:14,md:16,lg:16};
const controlIconSize = {xs:16,sm:16,md:20,lg:20};
function normalizeColor(color,tone){return color || (tone === 'default' || !tone ? 'gray' : tone);}

const ModalActionTone = /* @__PURE__ */ createContext('default');
export const Button = /* @__PURE__ */ forwardRef(function Button({ variant = 'primary', size = 'md', tone: explicitTone, icon, endIcon, loading = false, disabled = false, className, children, type = 'button', ...props }, ref) {
  const modalTone=useContext(ModalActionTone);
  const tone=explicitTone??(variant==='primary'?modalTone:'default');
  return <button ref={ref} type={type} className={cx('lu-button',className)} data-variant={variant} data-size={size} data-tone={tone} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
    {loading?<Icon name="Loader" size={20} className="lu-button-leading lu-spin"/>:icon&&<Icon name={icon} size={20} className="lu-button-leading"/>}
    {children!==undefined&&children!==null&&<span className="lu-button-label"><span>{children}</span></span>}
    {endIcon&&<Icon name={endIcon} size={20} className="lu-button-trailing"/>}
  </button>;
});
export const IconButton = /* @__PURE__ */ forwardRef(function IconButton({ icon, label, className, ...props }, ref) {
  return <Button ref={ref} icon={icon} aria-label={label} title={label} className={cx('lu-icon-button',className)} {...props}/>;
});
export function Badge({ children, tone = 'default', color, size = 'md', strong = false, borderless = false, icon, endIcon, className, ...props }) {
  if(size==='xs')size='sm';
  return <span className={cx('lu-badge',className)} data-size={size} data-color={normalizeColor(color,tone)} data-tone={tone} data-strong={strong} data-borderless={strong||borderless} {...props}>
    {icon&&<Icon name={icon} size={16} className="lu-badge-leading"/>}
    <span className="lu-badge-label"><span>{children}</span></span>
    {endIcon&&<Icon name={endIcon} size={16} className="lu-badge-trailing"/>}
  </span>;
}
export function CounterBadge({size='sm',className,...props}) { return <Badge size={size} className={cx('lu-counter-badge',className)} {...props}/>; }
export function Logo({size='xs',color,onlyIcon=false,className,...props}){
 const gradientId='vesper-mark-'+useId().replace(/:/g,'');
 const logoColor=color??'brand';
 const source=extendedDetails.logo[logoColor+'/'+onlyIcon]||extendedDetails.logo['gray-900/'+onlyIcon];
 const height={xs:24,sm:32,md:40,lg:48,xl:56,'2xl':64,'3xl':80}[size]||24;
 const brand=logoColor==='brand';
 const gradient=brand||logoColor==='gray-900'||logoColor==='white';
 const stops=brand?['#5500EE','#8A44F8','#CB9BFF']:logoColor==='white'?[
  'var(--vesper-color-scales-white-black-white)','var(--vesper-color-scales-white-black-white)','var(--vesper-color-scales-white-black-white)'
 ]:[
  'var(--vesper-color-scales-gray-900)','var(--vesper-color-scales-gray-600)','var(--vesper-color-scales-gray-400)'
 ];
 return <svg className={cx('lu-logo',className)} viewBox={'0 0 '+source.width+' '+source.height} width={Math.round(source.width*height/source.height)} height={height} role="img" aria-label="Vesper" {...props}>
  {gradient&&<defs>
   <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="16" y1="8" x2="64" y2="0">
    {stops.map((stop,i)=><stop key={i} offset={i/2} stopColor={stop} stopOpacity={logoColor==='white'?[1,.8,0][i]:undefined}/>)}
   </linearGradient>
  </defs>}
  <g transform="scale(.375)" fill={gradient?'url(#'+gradientId+')':source.parts[0].fill}>
   {[0,90,180,270].map(angle=><path key={angle} transform={'rotate('+angle+' 32 32)'} d="M16 0H49A15 15 0 0 1 64 15V16H16Z"/>)}
  </g>
  {!onlyIcon&&<text x="32.961" y="20.2" textLength="89.785" lengthAdjust="spacingAndGlyphs" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="22" fill={source.parts[0].fill}>Vesper</text>}
 </svg>;
}
const avatarSizes={'3xs':16,'2xs':20,xs:24,sm:32,md:40,lg:48,xl:56,'2xl':64};
export function Avatar({src,alt='',name='',size='md',status,className,initials,...props}){
 const pixels=typeof size==='number'?size:avatarSizes[size]||40;
 const namedSize=typeof size==='string'?size:Object.keys(avatarSizes).find(s=>avatarSizes[s]===pixels);
 const label=initials??name.split(' ').filter(Boolean).slice(0,2).map(s=>s[0]?.toUpperCase()).join('');
 const verified=extendedDetails.shapes['verified-'+namedSize];
 return <span className={cx('lu-avatar',className)} data-size={namedSize} data-content={src?'image':label?'initials':'placeholder'} style={{width:pixels,height:pixels}} {...props}>
  {src?<img src={src} alt={alt||name}/>:label?<span className="lu-avatar-initials" aria-label={name||label}>{label}</span>:<Icon name="User" size={pixels/2}/>}
  {status&&<span className="lu-avatar-status" role="img" data-status={status} aria-label={status}>{status==='verified'&&(verified?<SourceGlyph name={'verified-'+namedSize} size={parseInt(verified.viewBox.split(' ')[2])}/>:<Icon name="Check" size={Math.max(8,pixels/5)}/>)}</span>}
 </span>;
}
export function AvatarGroup({items,size='md',max=10,overflowCount,...props}){
 const layout=extendedDetails.groupSizes[size]||extendedDetails.groupSizes.md;
 const avatarSize=Object.keys(avatarSizes).find(key=>avatarSizes[key]===layout.size);
 const rest=overflowCount??Math.max(0,items.length-max);
 return <span className="lu-avatar-group" data-size={size} style={{'--lu-avatar-overlap':layout.gap+'px'}} {...props}>{items.slice(0,max).map((item,index)=><Avatar key={item.id||index} {...item} size={avatarSize}/>)}{rest>0&&<Avatar size={avatarSize} initials={'+'+rest}/>}</span>;
}
export function Field({ label, hint, error, id, children, required }) {
  const uid=useId();
  const fieldId=id||uid;
  const disabled=Boolean(children.props.disabled);
  const describedBy=[children.props['aria-describedby'],(hint||error)?fieldId+'-hint':null].filter(Boolean).join(' ')||undefined;
  return <div className="lu-field" data-disabled={disabled}>
    {label&&<label className="lu-field-label" htmlFor={fieldId} onClick={event=>event.preventDefault()}><span>{label}</span>{required&&<span className="lu-required">*</span>}</label>}
    {React.cloneElement(children,{id:fieldId,required,'aria-invalid':Boolean(error)||children.props['aria-invalid']===true||children.props['aria-invalid']==='true','aria-describedby':describedBy})}
    {(hint||error)&&<span className="lu-field-hint" id={fieldId+'-hint'} data-error={Boolean(error)}><Icon name={error?'CircleExclamation':'CircleInformation'} size={20}/><span>{error||hint}</span></span>}
  </div>;
}
const inputVariants={
 email:{type:'email',icon:'Mail',sourceVariant:'custom'},
 password:{type:'password',icon:'Lock',sourceVariant:'password',action:'password'},
 'share-link':{type:'url',icon:'Link',sourceVariant:'share-link',action:'copy'},
 yourdomain:{type:'text',sourceVariant:'website',prefix:'https://',suffix:'.com'},
 website:{type:'text',sourceVariant:'website',prefix:'https://',suffix:'.com'},
 date:{type:'date',icon:'Calendar',sourceVariant:'datepicker'},
 amount:{type:'number',sourceVariant:'left-select',currencyPosition:'left'},
 price:{type:'number',sourceVariant:'right-select',prefix:'$',currencyPosition:'right'}
};
function useFilled(value,defaultValue){
  const [localValue,setLocalValue]=useState(defaultValue??'');
  const current=value??localValue;
  return [String(current).length>0,setLocalValue];
}
export const TextInput = /* @__PURE__ */ forwardRef(function TextInput({ label, hint, error, icon, endIcon, variant='custom', size='md', className, id, required, ...props }, ref) {
  const config=inputVariants[variant]||{};
  return <Field {...{label,hint,error,id,required}}><InputControl {...config} {...props} ref={ref} icon={icon===undefined?config.icon:icon} endIcon={endIcon} size={size} className={className}/></Field>;
});
const InputControl=/* @__PURE__ */ forwardRef(function InputControl({icon,endIcon,size,className,id,sourceVariant='custom',value,defaultValue,onChange,onValueChange,type='text',action,prefix,suffix,currencyPosition,currency='USD',currencyOptions=['USD','EUR','GBP'],onCurrencyChange,onCopy,...props},ref){
  const [filled,setFilled]=useFilled(value,defaultValue);
  const [revealed,setRevealed]=useState(false);
  const input=React.useRef(null);
  React.useImperativeHandle(ref,()=>input.current);
  useFormReset(input,()=>{if(value===undefined)setFilled(input.current?.value||'');});
  const segmented=!['custom','datepicker'].includes(sourceVariant);
  function copyValue() {
    const text=input.current?.value||'';
    if(onCopy)onCopy(text);
    else navigator.clipboard?.writeText(text).catch(()=>{});
  }
  const control=<input id={id} ref={input} type={action==='password'&&revealed?'text':type} value={value} defaultValue={defaultValue} onChange={e=>{setFilled(e.target.value);onValueChange?.(e.target.value);onChange?.(e)}} {...props}/>;
  const inputContent=<>{icon&&<Icon name={icon} size={20}/>} {control}{endIcon&&<Icon name={endIcon} size={20}/>}</>;
  const currencyControl=<span className="lu-input-currency" data-position={currencyPosition}><select aria-label="Currency" defaultValue={currency} disabled={props.disabled} onChange={e=>onCurrencyChange?.(e.target.value)}>{currencyOptions.map(option=><option key={option}>{option}</option>)}</select><Icon name="ChevronDown" size={20}/></span>;
  return <div className={cx('lu-input-wrap',className)} data-size={size} data-source-variant={sourceVariant} data-invalid={Boolean(props['aria-invalid'])} data-filled={filled}>
    {currencyPosition==='left'&&currencyControl}
    {prefix!=null&&<span className="lu-input-prefix">{prefix}</span>}
    {segmented?<span className="lu-input-content">{inputContent}</span>:inputContent}
    {suffix!=null&&<span className="lu-input-suffix">{suffix}</span>}
    {currencyPosition==='right'&&currencyControl}
    {action==='password'&&<IconButton className="lu-input-action" icon="Eye" label={revealed?'Hide password':'Show password'} variant="ghost-secondary" size="md" disabled={props.disabled} onClick={()=>setRevealed(v=>!v)} aria-pressed={revealed}/>}
    {action==='copy'&&<IconButton className="lu-input-action" icon="Files" label="Copy link" variant="secondary" size="md" disabled={props.disabled} onClick={copyValue}/>}
  </div>;
});
const TextAreaControl=/* @__PURE__ */ forwardRef(function TextAreaControl({value,defaultValue,onChange,onValueChange,className,...props},ref){
  const [filled,setFilled]=useFilled(value,defaultValue);
  const input=React.useRef(null);
  React.useImperativeHandle(ref,()=>input.current);
  useFormReset(input,()=>{if(value===undefined)setFilled(input.current?.value||'');});
  return <textarea rows={4} ref={input} className={cx('lu-textarea',className)} data-filled={filled} value={value} defaultValue={defaultValue} onChange={e=>{setFilled(e.target.value);onValueChange?.(e.target.value);onChange?.(e)}} {...props}/>;
});
export const TextArea=/* @__PURE__ */ forwardRef(function TextArea({label,hint,error,id,required,className,...props},ref){
  return <Field {...{label,hint,error,id,required}}><TextAreaControl ref={ref} className={className} {...props}/></Field>;
});
function optionEntries(options,children){
  if(!children)return options.map(option=>typeof option==='string'?{value:option,label:option}:option);
  const result=[];
  React.Children.forEach(children,child=>{
    if(!React.isValidElement(child))return;
    if(child.type==='optgroup')result.push(...optionEntries([],child.props.children));
    else if(child.type==='option')result.push({value:String(child.props.value??child.props.children),label:child.props.children,disabled:child.props.disabled});
  });
  return result;
}
// Keep anchored popup menus inside the visible viewport, including on scroll and resize.
const SelectControl=/* @__PURE__ */ forwardRef(function SelectControl({options=[],children,className,value,defaultValue,onChange,onValueChange,placeholder,icon,multiple=false,size,name,id,disabled=false,required,defaultOpen=false,previewOpen=false,...props},ref){
  const select=React.useRef(null),root=React.useRef(null),trigger=React.useRef(null);
  const menuId=useId();
  const entries=optionEntries(options,children);
  const first=entries.find(option=>!option.disabled)?.value;
  const [localValue,setLocalValue]=useState(defaultValue??(placeholder?'':first??''));
  const actualValue=String(value??localValue);
  const selectedEntry=entries.find(option=>String(option.value)===actualValue);
  const [open,setOpen]=useState(defaultOpen&&!disabled),[active,setActive]=useState(-1);
  useMenuPlacement(root,trigger,open,'.lu-select-menu',{matchWidth:true,previewOpen});
  React.useImperativeHandle(ref,()=>select.current);
  const selected=Boolean(actualValue);
  useFormReset(select,()=>{if(value===undefined)setLocalValue(defaultValue??(placeholder?'':first??''));});
  const nativeOptions=children||entries.map(option=><option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>);
  useEffect(()=>{if(!open||previewOpen)return;const handler=e=>{if(root.current&&!root.current.contains(e.target))setOpen(false)};document.addEventListener('pointerdown',handler);return()=>document.removeEventListener('pointerdown',handler)},[open,previewOpen]);
  useEffect(()=>{if(disabled)setOpen(false);},[disabled]);
  useEffect(()=>{if(open&&active>=0)document.getElementById(menuId+'-'+active)?.scrollIntoView({block:'nearest'});},[open,active,menuId]);
  function nextEnabled(start,direction){
    for(let i=start+direction;i>=0&&i<entries.length;i+=direction)if(!entries[i].disabled)return i;
    return start;
  }
  function show(direction=1){
    const index=entries.findIndex(option=>String(option.value)===actualValue&&!option.disabled);
    setActive(index>=0?index:nextEnabled(direction>0?-1:entries.length,direction));
    setOpen(true);
  }
  function choose(index){
    const option=entries[index];
    if(!option||option.disabled)return;
    const next=String(option.value);
    if(select.current&&select.current.value!==next){
      select.current.value=next;
      select.current.dispatchEvent(new Event('change',{bubbles:true}));
    }
    if(value===undefined)setLocalValue(next);
    setOpen(false);
    trigger.current?.focus();
  }
  function handleKeys(e){
    if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
      e.preventDefault();
      if(!open){
        show(e.key==='ArrowUp'||e.key==='End'?-1:1);
        if(e.key!=='Home'&&e.key!=='End')return;
      }
      if(e.key==='Home')setActive(nextEnabled(-1,1));
      else if(e.key==='End')setActive(nextEnabled(entries.length,-1));
      else setActive(index=>nextEnabled(index,e.key==='ArrowUp'?-1:1));
    }else if(e.key==='Escape'&&open){e.preventDefault();setOpen(false);}
    else if((e.key==='Enter'||e.key===' ')&&open){e.preventDefault();choose(active);}
    else if(e.key==='Tab')setOpen(false);
  }
  function nativeChange(e){
    if(value===undefined)setLocalValue(e.target.value);
    onValueChange?.(e.target.value);
    onChange?.(e);
  }
  // The listbox is a custom, accessible single-select; keep native multi-select behavior.
  if(multiple||size>1)return <div className={cx('lu-select-trigger',className)} data-selected={selected} data-invalid={Boolean(props['aria-invalid'])}>
    <select className="lu-select-native" ref={select} id={id} name={name} value={value} defaultValue={defaultValue} multiple={multiple} size={size} disabled={disabled} required={required} onChange={nativeChange} {...props}>{nativeOptions}</select>
  </div>;
  return <div className={cx('lu-select-trigger',className)} data-selected={selected} data-invalid={Boolean(props['aria-invalid'])} ref={root} data-open={open}>
    <select className="lu-select-hidden" ref={select} name={name} value={actualValue} tabIndex={-1} aria-hidden="true" disabled={disabled} required={required} onChange={nativeChange} onInvalid={()=>trigger.current?.focus()}>
      {placeholder&&<option value="">{placeholder}</option>}{nativeOptions}
    </select>
    <button type="button" role="combobox" id={id} ref={trigger} className="lu-select-button" aria-haspopup="listbox" aria-expanded={open} aria-controls={open?menuId:undefined} aria-activedescendant={open&&active>=0?menuId+'-'+active:undefined} aria-invalid={props['aria-invalid']} aria-describedby={props['aria-describedby']} aria-label={props['aria-label']} aria-labelledby={props['aria-labelledby']} aria-required={required}
      onFocus={props.onFocus} onBlur={props.onBlur} disabled={disabled} onKeyDown={handleKeys} onClick={()=>open?setOpen(false):show()}>
      <span className="lu-select-content">
        {selectedEntry?.avatar?<Avatar {...selectedEntry.avatar} size={20}/>:(selectedEntry?.icon||icon)&&<Icon name={selectedEntry?.icon||icon} size={20}/>}
        <span className="lu-select-value" data-placeholder={!selected}>{selectedEntry?.label??placeholder??''}</span>
      </span>
      <Icon name="ChevronDown" size={20} className="lu-select-chevron"/>
    </button>
    {open&&<div className="lu-select-menu" id={menuId} role="listbox" aria-labelledby={id}>
      {entries.map((option,index)=><button type="button" role="option" id={menuId+'-'+index} aria-selected={String(option.value)===actualValue} data-active={index===active} key={option.value} tabIndex={-1} disabled={option.disabled} onPointerMove={()=>{if(!option.disabled)setActive(index)}} onMouseDown={e=>e.preventDefault()} onClick={()=>choose(index)}>
        {option.avatar&&<Avatar {...option.avatar} size={20}/>}{option.icon&&<Icon name={option.icon} size={20}/>}<span>{option.label}</span>{String(option.value)===actualValue&&<Icon name="Check" size={20} className="lu-select-check"/>}
      </button>)}
    </div>}
  </div>;
});
export const Select=/* @__PURE__ */ forwardRef(function Select({label,hint,error,id,required,options=[],children,className,...props},ref){
  return <Field {...{label,hint,error,id,required}}><SelectControl ref={ref} options={options} className={className} {...props}>{children}</SelectControl></Field>;
});
function checkedProps({onCheckedChange,onChange,...props}){
 return {...props,onChange:onCheckedChange?event=>{
  onCheckedChange(event.target.checked);
  onChange?.(event);
 }:onChange};
}
const Control=/* @__PURE__ */ forwardRef(function Control({type,children,className,helpText,labelPosition='right',indeterminate=false,...props},ref){
  const input=React.useRef(null);
  const mixed=type==='checkbox'&&indeterminate;
  React.useImperativeHandle(ref,()=>input.current);
  React.useLayoutEffect(()=>{if(input.current)input.current.indeterminate=mixed;},[mixed,props.checked]);
  return <label className={cx('lu-control',className)} data-label-position={labelPosition}><input type={type} ref={input} {...checkedProps(props)} aria-checked={mixed?'mixed':props['aria-checked']}/>{type==='checkbox'?<span className="lu-check"><Icon name={mixed?'Minus':'Check'} size={14}/></span>:<span className="lu-radio"/>}{(children||helpText)&&<span className="lu-control-copy">{children&&<span className="lu-control-label">{children}</span>}{helpText&&<small>{helpText}</small>}</span>}</label>;
});
export const Checkbox=/* @__PURE__ */ forwardRef((props,ref)=><Control {...props} ref={ref} type="checkbox"/>);
export const Radio=/* @__PURE__ */ forwardRef((props,ref)=><Control {...props} ref={ref} type="radio"/>);
export const Toggle=/* @__PURE__ */ forwardRef(function Toggle({children,className,variant='simple',labelPosition='right',helpText,...props},ref){
  return <label className={cx('lu-control lu-toggle',className)} data-label-position={labelPosition}><input type="checkbox" role="switch" ref={ref} {...checkedProps(props)}/><span className="lu-switch" data-variant={variant}><span>{variant==='with-icon'&&<Icon name="Check" size={12}/>}</span>{variant==='with-text'&&<span className="lu-switch-caption" aria-hidden="true"/>}</span>{(children||helpText)&&<span className="lu-control-copy">{children}{helpText&&<small>{helpText}</small>}</span>}</label>
});
export function ProgressBar({value=0,max=100,label,showValue=false,tooltip='none',...props}){const percent=max>0?Math.max(0,Math.min(100,value/max*100)):0;return <div className="lu-progress" data-tooltip={tooltip} {...props}>{(label||showValue)&&<div><span>{label}</span>{showValue&&<span>{Math.round(percent)}%</span>}</div>}<div className="lu-progress-track"><progress value={value} max={max} aria-label={label||'Progress'}/>{tooltip!=='none'&&<span className="lu-progress-tip" style={{'--lu-progress-position':percent+'%'}}>{Math.round(percent)}%<SourceGlyph name="tooltip-horizontal" size={32} className="lu-progress-tip-tail"/></span>}</div></div>}

function TagRemoveIcon() {
  const icon=tagRemoveIcon;
  return <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox={icon.viewBox}><path fill="currentColor" transform={icon.transform} d={icon.path}/></svg>;
}
export function Tag({children,onRemove,tone='default',color,size='md',selected=false,borderless=false,icon,avatar,removable=Boolean(onRemove),removeDisabled=false,removeLabel='Remove tag',className,...props}){
  if(size==='xs')size='sm';
  const tagColor=normalizeColor(color,tone);
  const leading=avatar?'avatar':icon?'icon':'none';
  const layout=tagLayouts[size+'/'+leading+'/'+removable];
  const removeColor=selected?'on color':tagColor;
  return <span className={cx('lu-tag',className)} data-size={size} data-color={tagColor} data-tone={tone} data-selected={selected} data-borderless={selected||borderless} data-leading={leading} data-removable={removable} {...props}>
    <span className="lu-tag-content">
      {leading==='avatar'?<Avatar {...avatar} size={layout.leadingSize} className="lu-tag-avatar"/>:leading==='icon'?<Icon name={icon} size={layout.leadingSize} className="lu-tag-icon"/>:null}
      <span className="lu-tag-label">{children}</span>
    </span>
    {removable&&<button className="lu-tag-remove" data-size={size} data-remove-color={removeColor} type="button" aria-label={removeLabel} disabled={removeDisabled} onClick={onRemove}><TagRemoveIcon/></button>}
  </span>;
}
export function Tooltip({children,content,description,position='top-center',open,disabled=false,triggerLabel='More information'}){
 const id=useId();
 const [dismissed,setDismissed]=useState(false);
 const rich=description!=null&&description!==false;
 const side=position==='left-center'||position==='right-center';
 const interactive=React.isValidElement(children)&&([Button,IconButton,'button','a','input','select','textarea'].includes(children.type)||children.props.tabIndex!=null);
 const trigger=children==null?<button type="button" className="lu-tooltip-trigger" aria-label={triggerLabel} aria-describedby={id} disabled={disabled}><SourceGlyph name="tooltip-trigger" size={20}/></button>:interactive?React.cloneElement(children,{'aria-describedby':[children.props['aria-describedby'],id].filter(Boolean).join(' ')}):children;
 return <span className="lu-tooltip" data-position={position} data-rich={rich} data-open={open} data-disabled={disabled} data-dismissed={dismissed} tabIndex={children!=null&&!interactive&&!disabled?0:undefined} aria-describedby={children!=null&&!interactive?id:undefined} onMouseEnter={()=>setDismissed(false)} onFocus={()=>setDismissed(false)} onKeyDown={e=>{if(e.key==='Escape')setDismissed(true)}}>
  {trigger}
  <span role="tooltip" id={id}>
   <span className="lu-tooltip-body"><Text variant="body-xs-medium" className="lu-tooltip-heading">{content}</Text>{rich&&<Text variant="body-xs" className="lu-tooltip-description">{description}</Text>}</span>
   <span className="lu-tooltip-tail"><SourceGlyph name={'tooltip-'+(side?'vertical':'horizontal')} size={32}/></span>
  </span>
 </span>;
}
export function Tabs({items,value,defaultValue,onChange,disabled=false,variant='secondary-button',panel=true,fullWidth=false,className,...props}){
 const [active,setActive]=useState(defaultValue);
 const enabled=items.filter(item=>!item.disabled);
 const selected=value??(enabled.some(item=>item.value===active)?active:enabled[0]?.value);
 function select(next){setActive(next);onChange?.(next)}
 function keyDown(e,index){
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||!enabled.length)return;
  e.preventDefault();
  const current=enabled.indexOf(items[index]);
  const direction=e.key==='ArrowLeft'?-1:1;
  const next=e.key==='Home'?0:e.key==='End'?enabled.length-1:(current+direction+enabled.length)%enabled.length;
  e.currentTarget.parentElement.querySelectorAll('[role=tab]:not(:disabled)')[next]?.focus();
  select(enabled[next].value);
 }
 return <div className={cx("lu-tabs",className)} role="tablist" data-variant={variant} data-panel={panel&&variant==='secondary-button'} data-full-width={fullWidth} {...props}>{items.map((item,index)=><button key={item.value} id={item.tabId} aria-controls={item.panelId} type="button" role="tab" disabled={disabled||item.disabled} aria-selected={selected===item.value} tabIndex={selected===item.value?0:-1} onClick={()=>select(item.value)} onKeyDown={e=>keyDown(e,index)}>{item.icon&&<Icon name={item.icon} size={16}/>} {item.label}</button>)}</div>;
}
const toneIcon={info:'CircleInformation',success:'CircleCheck',warning:'TriangleExclamation',critical:'CircleExclamation',default:'CircleInformation'};
export function Alert({title,children,tone='info',color,borderless=false,onClose,actions,...props}){
 const alertColor=normalizeColor(color,tone);
 return <div role="status" className="lu-alert" data-tone={tone} data-color={alertColor} data-borderless={borderless} data-dismissable={Boolean(onClose)} data-description={Boolean(children)} {...props}>
   <Icon name={toneIcon[alertColor]||'CircleInformation'} size={20} className="lu-alert-icon"/>
   <div className="lu-alert-content"><div className="lu-alert-text">{title&&<strong>{title}</strong>}{children&&<div>{children}</div>}</div>{actions&&<div className="lu-alert-actions">{actions}</div>}</div>
   {onClose&&<CloseButton color={alertColor} className="lu-alert-close" onClick={onClose}/>}
 </div>;
}
export function Accordion({items,underline=false,borderless=false,...props}){
 return <div className="lu-accordion" data-underline={underline} data-borderless={borderless} {...props}>
  {items.map((item,i)=><details key={item.id??i} open={item.open}>
   <summary>{item.title}<span className="lu-accordion-indicator">
    <Icon name="Minus" size={24}/><Icon name="Plus" size={24}/>
   </span></summary>
   <div className="lu-accordion-panel"><div>{item.content}</div></div>
  </details>)}
 </div>;
}
export function Breadcrumb({items,padding=false,borderless=true,...props}){
 return <nav aria-label="Breadcrumb" className="lu-breadcrumb" data-padding={padding} data-borderless={borderless} {...props}>
   {items.map((item,i)=>{
     const current=item.current??i===items.length-1;
     const home=item.icon==='home'||item.home;
     const kind=home?'home':'link';
     const text=home?<SourceGlyph name="home" size={20}/>:<>{item.icon&&<Icon name={item.icon} size={20}/>}<span>{item.label}</span></>;
     const attributes={className:'lu-breadcrumb-item','data-kind':kind,'data-current':current,'aria-current':current?'page':undefined,'aria-label':home?item.label:undefined};
     return <React.Fragment key={item.id||i}>{i>0&&<span className="lu-breadcrumb-separator" aria-hidden="true"><SourceGlyph name="slash" size={20}/></span>}{item.href&&!current?<a href={item.href} {...attributes}>{text}</a>:item.onClick?<button type="button" onClick={item.onClick} {...attributes}>{text}</button>:<span role={home?"img":undefined} {...attributes}>{text}</span>}</React.Fragment>;
   })}
 </nav>;
}
export function DatePickerMenu({value='',endValue='',range=false,breakpoint='desktop',compact=true,min,max,onApply,onCancel,...props}){
 const [picker,setPicker]=useState(null);
 const headings=React.useRef([]);
 const monthsId=useId();
 function closeMonths(){
  setPicker(null);
  headings.current[picker.index]?.focus({preventScroll:true});
 }
 const available=(year,month)=>!(min&&dateKey(new Date(year,month+1,0))<min||max&&dateKey(new Date(year,month,1))>max);
 const [start,setStart]=useState(value);
 const [end,setEnd]=useState(endValue);
 function initialMonth(){
  const parsed=value?new Date(value+'T12:00:00'):new Date();
  const d=Number.isNaN(parsed.getTime())?new Date():parsed;
  return new Date(d.getFullYear(),d.getMonth(),1);
 }
 const [month,setMonth]=useState(initialMonth);
 function cancel(){
  setPicker(null);
  setStart(value);
  setEnd(endValue);
  setMonth(initialMonth());
  onCancel?.();
 }
 const dateKey=date=>date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');
 const today=dateKey(new Date());
 const changeMonth=offset=>{
  setPicker(null);
  setMonth(m=>new Date(m.getFullYear(),m.getMonth()+offset,1));
 };
 const choose=key=>{
  setPicker(null);
  if(!range){setStart(key);return}
  if(!start||end){setStart(key);setEnd('');return}
  if(key<start){setEnd(start);setStart(key)}else setEnd(key);
 };
 const renderMonth=(date,index)=>{
  const first=new Date(date.getFullYear(),date.getMonth(),1);
  const startOffset=first.getDay();
  const picking=picker?.index===index;
  const year=picking?picker.year:date.getFullYear();
  const title=date.toLocaleDateString('en-US',{month:'long',year:'numeric'});
  const move=offset=>picking?setPicker({index,year:year+offset}):changeMonth(offset);
  return <div className="lu-datepicker-month" key={index} onKeyDown={e=>{
   if(picking&&e.key==='Escape'){e.preventDefault();e.stopPropagation();closeMonths()}
  }}>
   <div className="lu-datepicker-month-heading">
    <IconButton icon="ChevronLeft" label={picking?'Previous year':'Previous month'} size="sm" variant="ghost-secondary" onClick={()=>move(-1)}/>
    <button type="button" className="lu-datepicker-title" ref={el=>{headings.current[index]=el}} aria-expanded={picking}
     aria-controls={picking?monthsId:undefined} onClick={()=>picking?closeMonths():setPicker({index,year})}>
     <Text variant="body-md-medium">{picking?year:title}</Text><Icon name="ChevronDown" size={16}/>
    </button>
    <IconButton icon="ChevronRight" label={picking?'Next year':'Next month'} size="sm" variant="ghost-secondary" onClick={()=>move(1)}/>
   </div>
   {picking?<div className="lu-datepicker-options" role="group" id={monthsId} aria-label={'Choose month for '+year} onKeyDown={e=>{
    const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}[e.key];
    if(!offset)return;
    e.preventDefault();
    const buttons=[...e.currentTarget.children];
    buttons[buttons.indexOf(e.target)+offset]?.focus();
   }}>
    {Array.from({length:12},(_,i)=>{
     const d=new Date(year,i,1);
     return <button key={i} type="button" disabled={!available(year,i)}
      aria-pressed={year===date.getFullYear()&&i===date.getMonth()}
      aria-label={d.toLocaleDateString('en-US',{month:'long',year:'numeric'})}
      onClick={()=>{setMonth(new Date(year,i-index,1));closeMonths()}}>
      {d.toLocaleDateString('en-US',{month:'short'})}
     </button>;
    })}
   </div>:<>
   {range&&!compact&&breakpoint==='mobile'&&<div className="lu-datepicker-years">{[-1,0,1].map(offset=><button type="button" key={offset} className="lu-datepicker-year" data-current={offset===0} data-selected={false} onClick={()=>setMonth(m=>new Date(m.getFullYear()+offset,m.getMonth(),1))}>{date.getFullYear()+offset}</button>)}</div>}
   <div className="lu-datepicker-calendar">
    <div className="lu-datepicker-week">{['S','M','T','W','T','F','S'].map((day,i)=><span key={i} className="lu-datepicker-weekday">{day}</span>)}</div>
    {Array.from({length:6},(_,week)=><div className="lu-datepicker-week" key={week}>{Array.from({length:7},(_,day)=>{
     const d=new Date(first.getFullYear(),first.getMonth(),1-startOffset+week*7+day);
     const key=dateKey(d),other=d.getMonth()!==first.getMonth(),disabled=other||Boolean(min&&key<min||max&&key>max);
     const isSelected=key===start||Boolean(range&&end&&key>=start&&key<=end);
     const position=isSelected&&range&&end?(start===end?'none':key===start?'left':key===end?'right':'middle'):'none';
     const type=isSelected?'active':key===today?'today':'inactive';
     return <button key={key} type="button" className="lu-datepicker-day" data-day-type={type} data-position={type==='inactive'?'left':position} data-other-month={other} aria-label={d.toLocaleDateString('en-US',{dateStyle:'full'})} aria-pressed={isSelected} aria-current={key===today?'date':undefined} disabled={disabled} onClick={()=>choose(key)} onKeyDown={e=>{const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(delta){e.preventDefault();const buttons=[...e.currentTarget.closest('.lu-datepicker-calendar').querySelectorAll('.lu-datepicker-day')];const next=buttons[buttons.indexOf(e.currentTarget)+delta];next&&!next.disabled&&next.focus()}}}>{d.getDate()}</button>;
    })}</div>)}
   </div>
   </>}
  </div>;
 };
 return <div className="lu-datepicker-menu" data-compact={compact} data-range={range} data-breakpoint={breakpoint} {...props}>
  <div className="lu-datepicker-months">{renderMonth(month,0)}{range&&(compact||breakpoint==='desktop')&&<>{renderMonth(new Date(month.getFullYear(),month.getMonth()+1,1),1)}</>}</div>
  <div className="lu-datepicker-actions"><Button variant="secondary" size={compact?"sm":"lg"} onClick={cancel}>Cancel</Button><Button size={compact?"sm":"lg"} disabled={!start||range&&!end} onClick={()=>{setPicker(null);onApply?.(start,range?end:undefined)}}>Apply</Button></div>
 </div>;
}
export function Datepicker({label='Date',value,defaultValue='',endValue,defaultEndValue='',range=false,breakpoint='desktop',trigger='input',compact=true,placement='auto',name,id,disabled=false,required,min,max,hint,error,onChange,onValueChange,onRangeChange,...props}){
 const [localValue,setLocalValue]=useState(String(defaultValue||''));
 const [localEnd,setLocalEnd]=useState(defaultEndValue);
 const current=String(value??localValue),currentEnd=endValue??localEnd;
 const [open,setOpen]=useState(false),[align,setAlign]=useState('start');
 const root=React.useRef(null),input=React.useRef(null),field=React.useRef(null);
 useMenuPlacement(root,root,open,'.lu-datepicker-popup',{align,placement});
 const popupId=useId();
 useFormReset(input,()=>{if(value===undefined)setLocalValue(String(defaultValue||''));if(endValue===undefined)setLocalEnd(defaultEndValue);setOpen(false)});
 const close=()=>{setOpen(false);field.current?.focus()};
 function show(){if(disabled)return;const rect=root.current.getBoundingClientRect();const width=range&&breakpoint==='desktop'?(compact?561:641):compact?280:320;setAlign(rect.left+width>window.innerWidth-16&&rect.right-width>=16?'end':'start');setOpen(v=>!v)}
 useEffect(()=>{const outside=e=>{if(root.current&&!root.current.contains(e.target))setOpen(false)};document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[]);
 useEffect(()=>{if(disabled)setOpen(false)},[disabled]);
 const display=v=>v?v.split('-').reverse().join(range?'/':' / '):'';
 const apply=(next,last)=>{
  if(value===undefined)setLocalValue(next);if(endValue===undefined)setLocalEnd(last||'');
  if(input.current&&input.current.value!==next){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input.current,next);input.current.dispatchEvent(new Event('change',{bubbles:true}))}
  onValueChange?.(next);if(range)onRangeChange?.({start:next,end:last});close();
 };
 const formatted=display(current)+(range&&currentEnd?' – '+display(currentEnd):'');
 return <div className="lu-datepicker" data-breakpoint={breakpoint} data-trigger={trigger} data-range={range} data-align={align} ref={root} onKeyDown={e=>{if(e.key==='Escape'&&open){e.preventDefault();close()}}}>
  <input className="lu-datepicker-native" ref={input} type="date" name={name} value={current} onChange={onChange||(()=>{})} tabIndex={-1} aria-hidden="true" disabled={disabled} required={required} min={min} max={max} onInvalid={()=>field.current?.focus()}/>
  {trigger==='button'?<Button ref={field} variant="secondary" size="lg" icon="Calendar" disabled={disabled} aria-expanded={open} aria-haspopup="dialog" aria-controls={open?popupId:undefined} onClick={show}>{formatted||label}</Button>:<TextInput label={label} hint={hint} error={error} id={id} ref={field} icon="Calendar" placeholder={range?"DD/MM/YYYY – DD/MM/YYYY":"DD / MM / YYYY"} role="combobox" readOnly value={formatted} required={required} disabled={disabled} aria-haspopup="dialog" aria-expanded={open} aria-controls={open?popupId:undefined} onClick={show} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}}} {...props}/>}
  {open&&<div className="lu-datepicker-popup" id={popupId} role="dialog" aria-label="Choose date"><DatePickerMenu compact={compact} value={current} endValue={currentEnd} range={range} breakpoint={breakpoint} min={min} max={max} onCancel={close} onApply={apply}/></div>}
 </div>;
}
export function Divider({children,variant='label',icon,align='center',...props}){return <div className="lu-divider" role="separator" data-variant={icon?'icon':variant} data-align={align} {...props}>{(children||icon)&&<span className="lu-divider-label">{icon?<Icon name={icon} size={24}/>:children}</span>}</div>}
export function Pagination({page=1,count=5,onChange,breakpoint='desktop',onlyIcon=true,summary,...props}){
 const step=(direction,disabled,label)=> <button type="button" className="lu-page-step" data-icon-only={onlyIcon} disabled={disabled} aria-label={label+' page'} onClick={()=>onChange?.(page+direction)}>{direction<0&&<Icon name="ChevronLeft" size={20}/>}{!onlyIcon&&<span>{label}</span>}{direction>0&&<Icon name="ChevronRight" size={20}/>}</button>;
 return <nav className="lu-pagination" aria-label="Pagination" data-breakpoint={breakpoint} {...props}>{summary&&<span className="lu-page-summary">{summary}</span>}<span className="lu-page-group">{step(-1,page===1,'Previous')}{Array.from({length:count},(_,i)=>i+1).map(number=><button className="lu-page-number" type="button" key={number} data-current={page===number} aria-current={page===number?'page':undefined} onClick={()=>onChange?.(number)}><span className="lu-page-number-content">{number}</span></button>)}{step(1,page===count,'Next')}</span></nav>
}
export function Step({items,current=0,size='md',orientation='horizontal',text=true,onChange,...props}){
 const root=React.useRef(null);
 const [compact,setCompact]=useState(false);
 const layout=stepLayouts[size+'/'+orientation+'/'+text];
 const minimumItemWidth=text?128:(layout?.circle??32)+16;
 React.useLayoutEffect(()=>{
   const element=root.current;
   if(!element)return;
   const measure=()=>setCompact(orientation==='vertical'&&items.length>1&&element.clientWidth<items.length*minimumItemWidth);
   measure();
   const observer=new ResizeObserver(measure);
   observer.observe(element);
   return()=>observer.disconnect();
 },[orientation,items.length,minimumItemWidth]);
 const visibleIndex=Math.min(Math.max(current,0),items.length-1);
 return <ol className="lu-steps" data-size={size} data-orientation={orientation} data-text={text} data-compact={compact} ref={root} {...props}>
   {items.map((item,i)=>{
     if(compact&&i!==visibleIndex)return null;
     const complete=i<current,currentStep=i===current;
     const title=React.isValidElement(item)||typeof item!=='object'?item:item?.title;
     const description=!React.isValidElement(item)&&typeof item==='object'?item?.description:undefined;
     const Element=onChange?'button':'div';
     return <li key={compact?'compact':item?.id??i} data-current={currentStep} data-complete={complete} aria-current={currentStep?'step':undefined}>
       {!compact&&i<items.length-1&&<span className="lu-step-connector" data-complete={complete} aria-hidden="true"/>}
       <Element className="lu-step-item" {...(onChange?{type:'button',onClick:()=>onChange(i), 'aria-label':(compact?'Step '+(i+1)+' of '+items.length+', ':'')+(typeof title==='string'?title:'Step '+(i+1))}:{})}>
         <span className="lu-step-circle">{complete?<SourceGlyph name="check" size={size==='lg'?20:size==='md'?16:12} className="lu-step-check"/>:<span className="lu-step-number">{i+1}</span>}</span>
         {(text||compact)&&<span className="lu-step-text">
           {compact&&<span className="lu-step-progress">Step {i+1} of {items.length}</span>}
           {text&&<><span className="lu-step-title">{title}</span>{description&&<small className="lu-step-detail">{description}</small>}</>}
         </span>}
       </Element>
       {compact&&onChange&&i===visibleIndex&&<span className="lu-step-actions">
         <IconButton size="sm" variant="ghost-secondary" icon="ChevronLeft" label="Previous step" disabled={i===0} onClick={()=>onChange(i-1)}/>
         <IconButton size="sm" variant="ghost-secondary" icon="ChevronRight" label="Next step" disabled={i===items.length-1} onClick={()=>onChange(i+1)}/>
       </span>}
     </li>;
   })}
 </ol>;
}
export function Menu({items=[],sections,heading,onSelect,...props}){
 const groups=sections||[{items}];
 return <div className="lu-menu" role="menu" onKeyDown={e=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;const enabled=[...e.currentTarget.querySelectorAll('[role=menuitem]:not(:disabled)')];if(!enabled.length)return;e.preventDefault();const index=enabled.indexOf(document.activeElement);const next=e.key==='Home'?0:e.key==='End'?enabled.length-1:(index+(e.key==='ArrowDown'?1:-1)+enabled.length)%enabled.length;enabled[next]?.focus()}} {...props}>
   {heading&&<><div className="lu-menu-heading lu-menu-main-heading">{typeof heading==='object'&&!React.isValidElement(heading)&&heading.avatar?<><Avatar size={24} {...heading.avatar}/><span>{heading.label}</span></>:heading}</div><div className="lu-menu-divider" role="separator"/></>}
   {groups.map((group,index)=><React.Fragment key={group.id||index}>{index>0&&<div className="lu-menu-divider" role="separator"/>}{group.label&&<div className="lu-menu-heading">{group.label}</div>}{group.items.map(item=><button key={item.value||item.label} type="button" role="menuitem" data-critical={Boolean(item.critical)} disabled={item.disabled} onClick={()=>{item.onClick?.();onSelect?.(item.value||item.label)}}>
     {item.icon&&<Icon name={item.icon} size={20}/>}
     <span className="lu-menu-text"><span>{item.label}</span>{item.description&&<small>{item.description}</small>}</span>
     {item.endIcon&&<Icon name={item.endIcon} size={20}/>}
     {item.shortcut&&<span className="lu-menu-shortcut">{item.shortcut}</span>}
     {item.badge&&<Badge size="sm">{item.badge}</Badge>}
   </button>)}</React.Fragment>)}
 </div>;
}
export function Dropdown({label='Options',items,sections,heading,type='button',icon='DotsHorizontal',avatar={name:'User'},defaultOpen=false,open:controlledOpen,onOpenChange,onSelect,disabled=false,previewOpen=false,...props}){
  const [localOpen,setLocalOpen]=useState(defaultOpen);
  const open=!disabled&&(controlledOpen??localOpen);
  function setOpen(next){
    const value=typeof next==='function'?next(open):next;
    if(controlledOpen===undefined)setLocalOpen(value);
    if(value!==open)onOpenChange?.(value);
  }
  const root=React.useRef(null),trigger=React.useRef(null),pendingFocus=React.useRef(null);
  useMenuPlacement(root,trigger,open,'.lu-menu',{align:'end',previewOpen});
  useEffect(()=>{if(open&&pendingFocus.current){const options=root.current?.querySelectorAll('[role=menuitem]:not(:disabled)');const target=pendingFocus.current==='last'?options?.[options.length-1]:options?.[0];pendingFocus.current=null;target?.focus()}},[open]);
  useEffect(()=>{if(previewOpen||!open)return;function outside(e){if(root.current&&!root.current.contains(e.target))setOpen(false)}document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[previewOpen,open,onOpenChange]);
  const menuId=useId();
  const triggerProps={ref:trigger,disabled,'aria-controls':open?menuId:undefined,className:'lu-dropdown-trigger','aria-expanded':open,'aria-haspopup':'menu',onClick:()=>setOpen(v=>!v),onKeyDown:e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();pendingFocus.current=e.key==='ArrowUp'?'last':'first';if(!open)setOpen(true);else{const options=root.current?.querySelectorAll('[role=menuitem]:not(:disabled)');(pendingFocus.current==='last'?options?.[options.length-1]:options?.[0])?.focus();pendingFocus.current=null;}}}};
  function close(){setOpen(false);trigger.current?.focus();}
  return <div className="lu-dropdown" data-type={type} ref={root} onBlur={e=>{
    if(open&&!previewOpen&&e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))setOpen(false);
  }} onKeyDown={e=>{if(e.key==='Escape'&&open){e.preventDefault();close();}}} {...props}>
    {type==='icon-button'?<IconButton {...triggerProps} icon={icon} label={label} variant="secondary" size="sm"/>:type==='avatar'?<button type="button" aria-label={label} {...triggerProps}><Avatar size="sm" {...avatar}/></button>:<Button {...triggerProps} variant="secondary" endIcon="ChevronDown">{label}</Button>}
    {(open||previewOpen)&&<Menu id={menuId} items={items} sections={sections} heading={heading} onSelect={value=>{close();onSelect?.(value)}}
      inert={!open} aria-hidden={open?undefined:true} style={open?undefined:{visibility:'hidden'}}/>}
  </div>;
}
export function FlyoutMenu({label='Open flyout',items=[],sections,columns=1,breakpoint='desktop',inline=false,onSelect,...props}){
 const [open,setOpen]=useState(false);
 const root=React.useRef(null),trigger=React.useRef(null);
 useMenuPlacement(root,trigger,open&&!inline,'.lu-flyout-menu');
 const groups=sections||Array.from({length:Math.max(1,Math.min(3,columns))},(_,i)=>({items:items.slice(Math.ceil(items.length/columns)*i,Math.ceil(items.length/columns)*(i+1))}));
 const close=()=>{setOpen(false);trigger.current?.focus()};
 useEffect(()=>{const outside=e=>{if(root.current&&!root.current.contains(e.target))setOpen(false)};document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[]);
 const menu=<div className="lu-flyout-menu" data-columns={Math.min(3,groups.length)} data-breakpoint={breakpoint} role="menu">
  {groups.map((group,index)=><div className="lu-flyout-column" key={group.id||index}>{group.label&&<Text variant="body-xs-medium" className="lu-flyout-section-label">{group.label}</Text>}{group.items.map(item=><button type="button" role="menuitem" className="lu-flyout-item" key={item.value||item.label} disabled={item.disabled} data-description={Boolean(item.description)} onClick={()=>{item.onClick?.();onSelect?.(item.value||item.label);if(!inline)close()}}>
   {item.icon&&<Icon name={item.icon} size={24} className="lu-flyout-icon"/>}<span className="lu-flyout-content"><span className="lu-flyout-title"><Text variant="body-md-medium">{item.label}</Text>{item.badge&&<Badge size="md" color="brand">{item.badge}</Badge>}</span>{item.description&&<span className="lu-flyout-description">{item.description}</span>}</span></button>)}</div>)}
 </div>;
 return <div className="lu-flyout" data-inline={inline} ref={root} onKeyDown={e=>{if(e.key==='Escape'&&open){close();e.preventDefault()}}} {...props}>{!inline&&<Button ref={trigger} variant="secondary" endIcon="ChevronDown" aria-haspopup="menu" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{label}</Button>}{(inline||open)&&menu}</div>;
}
function NavigationLink({item,active,onChange,padding,breakpoint}){
 const [open,setOpen]=useState(false);
 const root=React.useRef(null),trigger=React.useRef(null);
 const menuId=useId(),hasMenu=Boolean(item.items?.length),pendingFocus=React.useRef(null);
 const current=item.value===active||item.items?.some(option=>option.value===active);
 useMenuPlacement(root,trigger,open&&breakpoint==='desktop','.lu-menu');
 useEffect(()=>{
  if(!open)return;
  if(pendingFocus.current){const options=root.current?.querySelectorAll('[role=menuitem]:not(:disabled)');(pendingFocus.current==='last'?options?.[options.length-1]:options?.[0])?.focus();pendingFocus.current=null;}
  const outside=event=>{if(!root.current?.contains(event.target))setOpen(false)};
  document.addEventListener('pointerdown',outside);
  return()=>document.removeEventListener('pointerdown',outside);
 },[open]);
 function close(){setOpen(false);trigger.current?.focus()}
 const link=<button ref={trigger} type="button" className="lu-nav-link" data-type={hasMenu||item.dropdown?'dropdown':'link'} data-current={Boolean(current)} data-padding={padding} aria-current={current&&!hasMenu?'page':undefined} aria-haspopup={hasMenu?'menu':undefined} aria-expanded={hasMenu?open:undefined} aria-controls={hasMenu&&open?menuId:undefined} onClick={()=>hasMenu?setOpen(value=>!value):onChange?.(item.value)} onKeyDown={event=>{if(hasMenu&&(event.key==='ArrowDown'||event.key==='ArrowUp')){event.preventDefault();pendingFocus.current=event.key==='ArrowUp'?'last':'first';if(open){const options=root.current?.querySelectorAll('[role=menuitem]:not(:disabled)');(pendingFocus.current==='last'?options?.[options.length-1]:options?.[0])?.focus();pendingFocus.current=null;}else setOpen(true)}}}>
  {item.icon&&<Icon name={item.icon} size={20}/>}<span>{item.label}</span>{item.badge&&<Badge size="sm" color="brand">{item.badge}</Badge>}{(hasMenu||item.dropdown)&&<Icon name="ChevronDown" size={20}/>}
 </button>;
 return hasMenu?<div className="lu-nav-group" ref={root} onKeyDown={event=>{if(event.key==='Escape'&&open){event.preventDefault();event.stopPropagation();close()}}}>{link}{open&&<Menu id={menuId} items={item.items} onSelect={value=>{close();onChange?.(value)}}/>}</div>:link;
}
function NavigationLinks({items,active,onChange,padding=true,breakpoint='desktop',sidebar=false,label}){
 return <nav className={cx('lu-navigation',sidebar&&'lu-sidebar-navigation')} data-breakpoint={breakpoint} aria-label={label||'Navigation'}>{items.map(item=><NavigationLink key={item.value} {...{item,active,onChange,padding,breakpoint}}/>)}</nav>;
}
function useResponsiveBreakpoint(requested,root,sidebar=false){
 const [width,setWidth]=useState(()=>typeof window==='undefined'?1280:window.innerWidth);
 React.useLayoutEffect(()=>{
  if(requested!=='auto')return;
  const measure=()=>setWidth(sidebar?window.innerWidth:(root.current?.getBoundingClientRect().width||window.innerWidth));
  measure();window.addEventListener('resize',measure);
  const observer=new ResizeObserver(measure);if(root.current&&!sidebar)observer.observe(root.current);
  return()=>{window.removeEventListener('resize',measure);observer.disconnect()};
 },[requested,root,sidebar]);
 return requested==='auto'?(width<768?'mobile':!sidebar&&width<1024?'tablet':'desktop'):requested;
}
export function Navigation({items=[],active,onChange,size='md',breakpoint:requestedBreakpoint='auto',className,padding=true,brand=<Logo/>,actions,menuOpen,defaultOpen=false,onMenuChange,...props}){
 const root=React.useRef(null),breakpoint=useResponsiveBreakpoint(requestedBreakpoint,root),menuId=useId();
 const [localOpen,setLocalOpen]=useState(defaultOpen);
 const open=menuOpen??localOpen;
 function setOpen(next){if(menuOpen===undefined)setLocalOpen(next);onMenuChange?.(next);}
 function close(){setOpen(false);root.current?.querySelector('.lu-navigation-menu-button')?.focus()}
 return <div className={cx('lu-navigation-frame',className)} ref={root} data-responsive={requestedBreakpoint==='auto'} data-breakpoint={breakpoint} data-menu-open={open} onKeyDown={event=>{if(event.key==='Escape'&&open&&breakpoint!=='desktop'){event.preventDefault();close()}}} {...props}>
  <div className="lu-navigation-container">
   <div className="lu-navigation-brand">{brand}</div>
   {breakpoint==='desktop'&&<NavigationLinks items={items} active={active} onChange={onChange} padding={padding} label="Primary navigation"/>}
   <div className="lu-navigation-actions">{breakpoint==='desktop'&&actions}{breakpoint!=='desktop'&&<NavigationMenuButton size={size} aria-expanded={open} aria-controls={open?menuId:undefined} onClick={()=>setOpen(!open)}/>}</div>
  </div>
  {breakpoint!=='desktop'&&open&&<div className="lu-navigation-mobile-menu" id={menuId}><NavigationLinks items={items} active={active} onChange={value=>{onChange?.(value);close()}} padding={padding} breakpoint={breakpoint} label="Primary navigation"/>{actions&&<div className="lu-navigation-mobile-actions">{actions}</div>}</div>}
 </div>;
}
export function NavigationMenuButton({size='md',...props}){
 const expanded=props['aria-expanded']===true;
 return <button type="button" aria-label={props['aria-expanded']===undefined?'Menu':expanded?'Close menu':'Open menu'} className="lu-navigation-menu-button" data-size={size} {...props}>{expanded?<SourceGlyph name="close" size={24}/>:<SourceGlyph name="hamburger" size={24}/>}</button>;
}
export function SidebarNavigation({items=[],sections,footerItems=[],active,onChange,breakpoint:requestedBreakpoint='auto',padding=true,brand=<Logo/>,defaultOpen=false,menuOpen,onMenuChange,className,...props}){
 const root=React.useRef(null),breakpoint=useResponsiveBreakpoint(requestedBreakpoint,root,true),menuId=useId();
 const [localOpen,setLocalOpen]=useState(defaultOpen),open=menuOpen??localOpen;
 function setOpen(next){if(menuOpen===undefined)setLocalOpen(next);onMenuChange?.(next)}
 function close(){setOpen(false);requestAnimationFrame(()=>root.current?.querySelector('.lu-navigation-menu-button')?.focus())}
 function select(value){onChange?.(value);if(breakpoint==='mobile')close()}
 const groups=sections||[{items}];
 const panel=<div className="lu-sidebar-panel"><div className="lu-sidebar-content"><div className="lu-sidebar-brand">{brand}</div><div className="lu-sidebar-sections">{groups.map((group,i)=><div className="lu-sidebar-section" key={group.id||i}>{group.label&&<Text variant="body-xs-medium" className="lu-sidebar-section-title">{group.label}</Text>}<NavigationLinks sidebar items={group.items} active={active} onChange={select} padding={padding} breakpoint={breakpoint} label={typeof group.label==='string'?group.label:'Sidebar navigation'}/></div>)}</div></div>{footerItems.length>0&&<div className="lu-sidebar-footer"><NavigationLinks sidebar items={footerItems} active={active} onChange={select} padding={padding} breakpoint={breakpoint} label="Support"/></div>}</div>;
 return <div className={cx('lu-sidebar-frame',className)} ref={root} data-breakpoint={breakpoint} data-menu-open={open} onKeyDown={event=>{if(event.key==='Escape'&&open&&breakpoint==='mobile'){event.preventDefault();close()}}} {...props}>{breakpoint==='desktop'?panel:<><div className="lu-sidebar-mobile-header">{brand}<NavigationMenuButton aria-expanded={open} aria-controls={open?menuId:undefined} onClick={()=>setOpen(!open)}/></div>{open&&<div className="lu-sidebar-mobile-overlay" id={menuId}><button className="lu-sidebar-backdrop" tabIndex={-1} aria-label="Dismiss overlay" onClick={close}/>{panel}<CloseButton className="lu-sidebar-mobile-close" color="on color" label="Close menu" onClick={close}/></div>}</>}</div>;
}
export function FileUploader({onChange,accept,multiple=false,disabled=false,error=false,hint='Accepts .gif .jpg and .png',...props}){
 const [names,setNames]=useState([]),[dragging,setDragging]=useState(false);
 function choose(files){if(disabled)return;const incoming=Array.from(files);setNames(incoming.map(f=>f.name));onChange?.(incoming);}
 return <label className="lu-upload" data-disabled={disabled} data-error={Boolean(error)} data-dragging={dragging} onDragOver={e=>{e.preventDefault();if(!disabled)setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);choose(e.dataTransfer.files)}} {...props}><div className="lu-upload-content"><Icon name="ImageCircle" size={24}/><div className="lu-upload-copy"><strong>Drop your file(s) here or <span className="lu-upload-link">Upload</span></strong><span>{names.length?names.join(', '):hint}</span></div></div><input type="file" accept={accept} multiple={multiple} disabled={disabled} onChange={e=>choose(e.target.files)} aria-label="Upload file"/></label>;
}
export function FileProgressCard({name='Document.pdf',detail,progress=0,complete=false,failed=false,paused=false,onPause,onRemove,onRetry,onDownload,...props}){
 return <div className="lu-file-progress-card" data-complete={complete} data-failed={failed} {...props}>
  <div className="lu-file-progress-main"><span className="lu-file-progress-icon"><Icon name="File" size={16}/></span><div className="lu-file-progress-text"><Text variant="body-sm-medium">{name}</Text>{failed?<Text variant="body-xs">{detail||'Upload failed'}</Text>:!complete?<ProgressBar value={progress}/>:null}</div>
  {complete&&onDownload&&<IconButton icon="Download" label="Download file" size="sm" variant="ghost-secondary" onClick={onDownload}/>} {!complete&&!failed&&onPause&&<IconButton icon={paused?'Play':'Pause'} label={paused?'Resume upload':'Pause upload'} size="sm" variant="ghost-secondary" onClick={onPause}/>}</div>
  {onRemove&&<CloseButton label="Remove file" className="lu-file-progress-close" onClick={onRemove}/>}
  {failed&&<div className="lu-file-progress-action"><Button size="sm" tone="critical" variant="link" onClick={onRetry}>Try again</Button></div>}
 </div>;
}
export function Table({columns,rows,striped=false,style,bordered=true,radius,selectable=false,rowActions,selectionColumn,selectedRowKeys,defaultSelectedRowKeys=[],onSelectionChange,getRowKey=(row,index)=>row.id??index,...props}){
 const [localSelection,setLocalSelection]=useState(defaultSelectedRowKeys);
 const selection=selectedRowKeys??localSelection;
 const selected=new Set(selection);
 const keys=rows.map(getRowKey);
 const allChecked=keys.length>0&&keys.every(key=>selected.has(key));
 const someChecked=!allChecked&&keys.some(key=>selected.has(key));
 const separate=selectable&&selectionColumn==null;
 const fixed=columns.length>0&&columns.every(c=>typeof c.width==='number');
 const corner=radiusTokens.includes(radius)?'calc(var(--vesper-radius-'+radius+') * 1px)':undefined;
 const firstKey=columns[0]?.key;
 function updateSelection(rowKeys,checked){
  const next=checked?[...new Set([...selection,...rowKeys])]:selection.filter(key=>!rowKeys.includes(key));
  if(selectedRowKeys===undefined)setLocalSelection(next);
  onSelectionChange?.(next);
 }
 const selectAll=label=><Checkbox aria-label={label==null?'Select visible rows':undefined} checked={allChecked} indeterminate={someChecked} disabled={!keys.length} onChange={event=>updateSelection(keys,event.target.checked)}>{label}</Checkbox>;
 function selectRow(index,label){
  const name=rows[index][firstKey];
  return <Checkbox aria-label={label==null?'Select '+(typeof name==='string'?name:keys[index]):undefined} checked={selected.has(keys[index])} onChange={event=>updateSelection([keys[index]],event.target.checked)}>{label}</Checkbox>;
 }
 return <div className="lu-table-wrap" data-bordered={bordered} style={{'--table-radius':corner}}>
  <table className="lu-table" data-striped={striped} style={{...(fixed&&!separate&&!rowActions?{width:columns.reduce((sum,c)=>sum+c.width,0),tableLayout:'fixed'}:{}),...style}} {...props}>
   <colgroup>
    {separate&&<col className="lu-table-check"/>}
    {columns.map(col=><col key={col.key} style={{width:col.width}}/>)}
    {rowActions&&<col className="lu-table-actions"/>}
   </colgroup>
   <thead><tr>
    {separate&&<th scope="col" className="lu-table-check">{selectAll(null)}</th>}
    {columns.map(col=><th scope="col" key={col.key}>{col.key===selectionColumn?selectAll(col.label):col.label}</th>)}
    {rowActions&&<th scope="col" className="lu-table-actions">Actions</th>}
   </tr></thead>
   <tbody>{rows.map((row,index)=>{
    const stripe=striped&&index%2===1;
    return <tr key={keys[index]} aria-selected={separate||selectionColumn!=null?selected.has(keys[index]):undefined}>
     {separate&&<td className="lu-table-check" data-striped={stripe} data-cell-type="checkbox">{selectRow(index,null)}</td>}
     {columns.map(col=>{
      const value=row[col.key];
      const content=col.render?col.render(row):col.type==='badge'&&value!=null?
       <Badge size="sm" color={col.badgeColors?.[value]??'gray'}>{value}</Badge>:value;
      const check=col.key===selectionColumn;
      return <td key={col.key} data-column-label={typeof col.label==='string'?col.label:undefined} data-cell-type={check?'checkbox':col.type||'heading'} data-striped={stripe}>{check?selectRow(index,content):content}</td>;
     })}
     {rowActions&&<td data-cell-type="text" data-striped={stripe} className="lu-table-actions"><div className="lu-layout-actions">{rowActions(row,index)}</div></td>}
    </tr>;
   })}</tbody>
  </table>
 </div>;
}
export function Modal({open,onClose,title,children,footer,tone,icon,variant='simple',breakpoint='desktop',inline=false,className,...props}){
 const ref=React.useRef(null);
 const titleId=useId();
 useEffect(()=>{if(inline)return;if(open&&!ref.current?.open)ref.current?.showModal();if(!open&&ref.current?.open)ref.current?.close()},[open,inline]);
 return <dialog className={cx('lu-modal',className)} data-inline={inline} open={inline?Boolean(open):undefined} ref={ref} aria-labelledby={title?titleId:undefined} data-variant={variant} data-breakpoint={breakpoint} onCancel={e=>{e.preventDefault();onClose?.()}} onClick={e=>{if(e.target===ref.current)onClose?.()}} {...props}>
   <div className="lu-modal-content">{(tone||icon)&&<div className="lu-modal-icon" data-tone={tone||'info'}><Icon name={icon||toneIcon[tone]||'CircleInformation'} size={20}/></div>}<div className="lu-modal-text">{title&&<strong id={titleId}>{title}</strong>}<div>{children}</div></div>{onClose&&<CloseButton className="lu-modal-close" label="Close" onClick={onClose}/>}</div>
   {footer&&<footer><ModalActionTone.Provider value={tone||'default'}>{footer}</ModalActionTone.Provider></footer>}
 </dialog>
}
export function Banner({title,children,tone='brand',color:explicitColor,icon,action,onClose,fullWidth=false,breakpoint='desktop',...props}){
 const color=normalizeColor(explicitColor,tone);
 const isLink=React.isValidElement(action)&&action.type===Button&&['link','link-color'].includes(action.props.variant);
 const linkProps=color==='gray'?{variant:'link',tone:'default'}:{variant:'link-color',tone:color==='brand'?'default':color};
 const bannerAction=isLink?React.cloneElement(action,linkProps):action;
 return <div className="lu-banner-frame" data-breakpoint={breakpoint} data-full-width={fullWidth} {...props}>
   <div className="lu-banner" data-tone={color} data-full-width={fullWidth} data-breakpoint={breakpoint} data-dismissable={Boolean(onClose)}>
     <div className="lu-banner-content">{icon&&<Icon name={icon} size={20}/>}<div>{title&&<strong>{title}</strong>}{children}</div>{bannerAction}</div>
     {onClose&&<CloseButton className="lu-banner-close" color={color} onClick={onClose}/>}
   </div>
 </div>;
}
export function Rating({value,defaultValue=0,onChange,max=5,disabled=false,...props}){
 const [local,setLocal]=useState(defaultValue);
 const score=value??local;
 const current=Math.max(1,Math.min(max,Math.round(score)));
 const choose=next=>{if(value===undefined)setLocal(next);onChange?.(next)};
 function move(e,index){
  const next={ArrowLeft:index===1?max:index-1,ArrowUp:index===1?max:index-1,
   ArrowRight:index===max?1:index+1,ArrowDown:index===max?1:index+1,Home:1,End:max}[e.key];
  if(!next)return;
  e.preventDefault();
  e.currentTarget.parentElement.children[next-1].focus();
  choose(next);
 }
 return <div className="lu-rating" role="radiogroup" aria-label="Rating" {...props}>{Array.from({length:max},(_,i)=>{
  const fill=Math.min(1,Math.max(0,score-i));
  return <button key={i} type="button" role="radio" disabled={disabled} tabIndex={current===i+1?0:-1}
   aria-checked={score>0&&current===i+1} aria-label={i===0?'1 star':(i+1)+' stars'}
   onKeyDown={e=>move(e,i+1)} onClick={()=>choose(i+1)}><SourceGlyph name="star" size={24} className="lu-rating-star"/><span className="lu-rating-fill" style={{clipPath:'inset(0 '+(100-fill*100)+'% 0 0)'}}><SourceGlyph name="star" size={24} className="lu-rating-star"/></span></button>})}</div>}
export function InlineText({children,tone='default',icon,error=false,disabled=false,className,...props}){
 return <span className={cx('lu-inline-text',className)} data-tone={error?'critical':tone} data-disabled={disabled} {...props}>{icon&&<Icon name={icon} size={16}/>}<span className="lu-inline-text-label">{children}</span></span>;
}
export function InlineLabel({className,...props}){return <InlineText {...props} className={cx('lu-inline-label',className)}/>;}
export function Toast({variant='simple',breakpoint='desktop',inline=false,action,title,children,tone='info',icon,onClose,className,...props}){
 const simple=variant==='simple';
 return <div className={cx('lu-toast',className)} data-variant={variant} data-breakpoint={breakpoint} data-inline={inline} data-tone={tone} role="status" {...props}>
   {simple?<><span className="lu-toast-text">{title??children}</span>{(action||onClose)&&<div className="lu-toast-actions">{action}{onClose&&<span className="lu-toast-dismiss-slot"><CloseButton className="lu-toast-close" onClick={onClose}/></span>}</div>}</>:<>
     <span className="lu-toast-icon"><Icon name={icon||'Bell'} size={20}/></span>
     <div className="lu-toast-main"><div className="lu-toast-text">{title&&<strong className="lu-toast-title">{title}</strong>}{children&&<span className="lu-toast-description">{children}</span>}</div>{action&&<div className="lu-toast-actions">{action}</div>}</div>
   </>}
 </div>;
}
