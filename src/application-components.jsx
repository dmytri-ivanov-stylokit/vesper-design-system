import React,{useId,useMemo,useState,useRef,useLayoutEffect} from 'react';
import {Avatar,Badge,Body,Button,Checkbox,Heading,Icon,IconButton,Logo,Pagination,ProgressBar,Radio,Table,Text,TextInput,TextArea,Modal,Dropdown,InlineText,CloseButton} from './design-system.jsx';

const cx=(...parts)=>parts.filter(Boolean).join(' ');
const numberFormat=/* @__PURE__ */ new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const safeNumber=value=>typeof value==='number'&&Number.isFinite(value)?value:0;

export function ApplicationCard({header,footer,children,compact=false,flush=false,className,...props}){
 return <section className={cx('va-card',className)} data-compact={compact} {...props}>
  {header&&<div className="va-card-header-slot">{header}</div>}
  <div className="va-card-body" data-flush={flush}>{children}</div>
  {footer&&<div className="va-card-footer-slot">{footer}</div>}
 </section>;
}
export function ApplicationHeader({title,description,actions,leading,badge,children,variant='section',divider=false,className,...props}){
 const size=variant==='page'?'2xl':'lg';
 return <header className={cx('va-header',className)} data-variant={variant} data-divider={divider} {...props}>
  <div className="va-header-main">
   <div className="va-header-leading">{leading&&<div className="va-header-icon">{leading}</div>}<div className="va-header-text"><div className="va-title-row">{typeof title==='string'||typeof title==='number'?<Heading as={variant==='page'?'h1':'h2'} size={size}>{title}</Heading>:<div className="va-title-control">{title}</div>}{badge}</div>{description&&<Body size="sm">{description}</Body>}</div></div>
   {actions&&<div className="va-actions">{actions}</div>}
  </div>{children&&<div className="va-header-content">{children}</div>}
 </header>;
}
export function ApplicationFooter({summary,children,actions,className,...props}){
 return <footer className={cx('va-footer',className)} {...props}>{summary&&<div className="va-footer-summary">{summary}</div>}{children}{actions&&<div className="va-actions">{actions}</div>}</footer>;
}
export function ActionPanel({title,description,children,actions,layout='stacked',tone='default',className,...props}){
 return <section className={cx('va-action-panel',className)} data-layout={layout} data-tone={tone} {...props}>
  <div className="va-action-content"><div className="va-action-heading"><Heading as="h3" size="xl">{title}</Heading>{description&&<Body size="sm">{description}</Body>}</div>{children}</div>
  {actions&&<div className="va-actions">{actions}</div>}
 </section>;
}
export function StackedList({items=[],density='default',divided=true,className,...props}){
 return <ul className={cx('va-stacked-list',className)} data-density={density} data-divided={divided} {...props}>{items.map((item,index)=><li key={item.id??index} className="va-stacked-row">
  <div className="va-stacked-leading">{item.avatar?<Avatar size="sm" {...item.avatar}/>:item.icon?<Icon name={item.icon} size={20}/>:item.leading}<div className="va-stacked-copy"><Text variant="body-sm-medium">{item.title}</Text>{item.description&&<Body size="sm">{item.description}</Body>}</div></div>
  {(item.metadata||item.action)&&<div className="va-stacked-trailing">{item.metadata&&<div className="va-stacked-meta">{item.metadata}</div>}{item.action}</div>}
 </li>)}</ul>;
}
export function RadioCardGroup({name,label,options=[],value,defaultValue,onChange,layout='list',density='standard',disabled=false,className,...props}){
 const autoId=useId(),groupName=name||autoId;
 const [local,setLocal]=useState(defaultValue??options.find(option=>!option.disabled)?.value);
 const selected=value??local;
 const choose=next=>{if(value===undefined)setLocal(next);onChange?.(next);};
 return <fieldset className={cx('va-radio-group',className)} data-layout={layout} data-density={density} disabled={disabled} {...props}>
  {label&&<legend><Text variant="body-md-medium">{label}</Text></legend>}
  <div className="va-radio-options">{options.map(option=>{
   const active=selected===option.value;
   return <div key={option.value} className="va-radio-option" data-selected={active} data-disabled={disabled||Boolean(option.disabled)}>
    <Radio name={groupName} value={option.value} checked={active} disabled={disabled||option.disabled} onChange={()=>choose(option.value)}>
     <span className="va-radio-option-content">{option.icon&&<span className="va-choice-icon"><Icon name={option.icon} size={20}/></span>}<span className="va-choice-text"><Text variant="body-sm-medium">{option.label}</Text>{option.description&&<Body as="span" size="sm">{option.description}</Body>}{option.detail&&<Body as="span" size="xs">{option.detail}</Body>}</span>{option.trailing&&<span className="va-choice-trailing">{option.trailing}</span>}</span>
    </Radio>
   </div>;
  })}</div>
 </fieldset>;
}
export function ApplicationNotification({title,description,icon,avatar,tone='info',actions,variant='inline',onDismiss,className,...props}){
 const toneIcon={info:'CircleInformation',success:'CircleCheck',warning:'TriangleExclamation',critical:'CircleExclamation',default:'Bell'};
 return <article className={cx('va-notification',className)} data-variant={variant} data-tone={tone} role="status" {...props}>
  <div className="va-notification-main">
   {avatar?<Avatar size="md" {...avatar}/>:variant!=='split'||icon?<span className="va-notification-icon"><Icon name={icon||toneIcon[tone]||'Bell'} size={20}/></span>:null}
   <div className="va-notification-content"><Text variant="body-sm-medium">{title}</Text>{description&&<Body size="sm">{description}</Body>}{variant==='below'&&actions&&<div className="va-actions">{actions}</div>}</div>
   {onDismiss&&<CloseButton label="Dismiss notification" onClick={onDismiss}/>}
  </div>
  {variant!=='below'&&actions&&<div className="va-notification-actions">{actions}</div>}
 </article>;
}

function seriesValues(values=[]){return values.map(item=>safeNumber(typeof item==='number'?item:item.value));}
function linePoints(values,width,height,max){return values.map((value,index)=>({x:values.length<2?width/2:index/(values.length-1)*width,y:height-clamp(value/max,0,1)*height}));}
export function Sparkline({values=[],tone='brand',label='Trend',className,...props}){
 const data=seriesValues(values);const max=Math.max(1,...data);const points=linePoints(data,112,64,max);const path=points.map(p=>`${p.x},${p.y}`).join(' ');
 return <svg className={cx('va-sparkline',className)} data-tone={tone} viewBox="0 0 112 64" role="img" aria-label={label} preserveAspectRatio="none" {...props}>
  {points.length>0&&<><polygon points={`0,64 ${path} 112,64`} className="va-chart-area"/><polyline points={path} className="va-chart-line" vectorEffect="non-scaling-stroke"/></>}
 </svg>;
}
export function MetricCard({label,value,icon,badge,change,trend='positive',helper,series,progress,actions,variant='standard',compact=false,className,...props}){
 const changeContent=change!=null?<div className="va-metric-trend"><Badge color={trend==='negative'?'critical':trend==='neutral'?'gray':'success'} borderless icon={trend==='negative'?'ArrowDown':trend==='neutral'?undefined:'ArrowUp'}>{change}</Badge>{helper&&<Body size="xs">{helper}</Body>}</div>:helper?<Body size="xs">{helper}</Body>:null;
 const inlineChange=['badge','icon','progress'].includes(variant);
 const first=variant==='value-first';
 const labelRow=<div className="va-metric-label">
  <div className="va-metric-label-text">{variant==='standard'&&icon&&<Icon name={icon} size={20}/>}<Text variant="body-sm-medium">{label}</Text></div>
  {badge}{!first&&actions}
 </div>;
 const amount=<div className="va-metric-value"><Heading as="h3" size={variant==='icon'?'2xl':'3xl'}>{value}</Heading>{inlineChange&&changeContent}</div>;
 const plot=series?.length>0&&<Sparkline values={series} tone={trend==='negative'?'critical':'brand'} label={String(label)+' trend'}/>;
 return <section className={cx('va-metric-card',className)} data-variant={variant} data-compact={compact} {...props}>
  {variant==='icon'&&icon&&<div className="va-metric-icon"><Icon name={icon} size={32}/></div>}
  <div className="va-metric-content">
   {first&&<div className="va-metric-top">{icon&&<Icon name={icon} size={24}/>}{changeContent}{actions}</div>}
   {variant==='standard'&&labelRow}
   <div className="va-metric-body">
    <div className="va-metric-main">
     {first?<>{amount}{labelRow}</>:variant==='standard'?<>{amount}{changeContent}</>:<>{labelRow}{amount}</>}
    </div>
    {plot}
   </div>
   {progress!==undefined&&<div className="va-metric-progress"><ProgressBar value={progress} label={String(label)}/><Body size="xs">{progress}% of target</Body></div>}
  </div>
 </section>;
}

const chartColors=['brand','info','success','warning','critical','gray'];
function dataRows(data){return data.map((item,index)=>typeof item==='number'?{label:String(index+1),value:safeNumber(item)}:{label:item.label??String(index+1),value:safeNumber(item.value),series:item.series?.map(safeNumber)});}
function AxisChart({data,type,max,formatValue,label}){
 const seriesCount=Math.max(1,...data.map(item=>item.series?.length||1));
 const upper=Math.max(1,max==null?Math.max(...data.flatMap(item=>item.series||[item.value])):safeNumber(max));
 const points=linePoints(data.map(item=>item.value),640,288,upper);
 const ticks=[1,.75,.5,.25,0];
 return <div className="va-axis-chart" role="img" aria-label={`${label}. ${data.map(item=>item.label+': '+formatValue(item.value)).join(', ')}`}>
  <div className="va-chart-y" aria-hidden="true">{ticks.map(tick=><span key={tick}>{formatValue(upper*tick)}</span>)}</div>
  <div className="va-chart-main"><div className="va-plot" data-type={type} aria-hidden="true">
   <div className="va-chart-grid">{ticks.map(tick=><i key={tick}/>)}</div>
   {type==='bar'?<div className="va-bar-series">{data.map((item,i)=><div className="va-bar-group" key={i}>{(item.series||[item.value]).map((value,j)=><div className="va-bar" key={j} data-series={chartColors[j%chartColors.length]} title={`${item.label}: ${formatValue(value)}`} style={{height:`${clamp(value/upper,0,1)*100}%`}}/>)}</div>)}</div>:<svg className="va-line-plot" viewBox="0 0 640 288" preserveAspectRatio="none">{Array.from({length:seriesCount},(_,j)=>{const series=data.map(item=>item.series?.[j]??(j===0?item.value:0));const pts=linePoints(series,640,288,upper);const line=pts.map(p=>`${p.x},${p.y}`).join(' ');return <g key={j} data-series={chartColors[j%chartColors.length]}>{j===0&&pts.length>0&&<polygon className="va-chart-area" points={`${pts[0].x},288 ${line} ${pts.at(-1).x},288`}/>}<polyline className="va-chart-line" points={line} vectorEffect="non-scaling-stroke"/>{pts.map((pt,i)=><circle key={i} cx={pt.x} cy={pt.y} r="3" className="va-chart-dot"><title>{data[i].label}: {formatValue(series[i])}</title></circle>)}</g>})}</svg>}
  </div><div className="va-chart-x" style={{'--plot-count':data.length}} aria-hidden="true">{data.map((item,i)=><span key={i}>{item.label}</span>)}</div></div>
 </div>;
}
function DonutChart({data,formatValue,label,size='md'}){
 const total=data.reduce((sum,item)=>sum+Math.max(0,item.value),0);let start=0;
 const stops=data.map((item,i)=>{const end=start+(total?Math.max(0,item.value)/total*100:0);const stop=`var(--va-chart-${chartColors[i%chartColors.length]}) ${start}% ${end}%`;start=end;return stop;});
 return <div className="va-donut-chart" data-size={size} role="img" aria-label={`${label}. ${data.map(item=>item.label+': '+formatValue(item.value)).join(', ')}`}><div className="va-donut" style={{background:total?`conic-gradient(${stops.join(',')})`:undefined}}><div className="va-donut-center"><Heading as="h3" size="3xl">{formatValue(total)}</Heading><Body size="xs">Total</Body></div></div><div className="va-chart-legend">{data.map((item,i)=><div key={i}><i data-series={chartColors[i%chartColors.length]}/><Body size="sm">{item.label}</Body><Text variant="body-sm-medium">{formatValue(item.value)}</Text></div>)}</div></div>;
}
function RadarChart({data,max,formatValue,label}){
 const upper=Math.max(1,max==null?Math.max(...data.map(item=>item.value)):safeNumber(max));const center=150,radius=100;
 const position=(index,scale=1)=>{const angle=-Math.PI/2+index*2*Math.PI/Math.max(1,data.length);return [center+Math.cos(angle)*radius*scale,center+Math.sin(angle)*radius*scale];};
 const polygon=scale=>data.map((_,i)=>position(i,scale).join(',')).join(' ');
 return <svg className="va-radar-chart" viewBox="0 0 300 300" role="img" aria-label={`${label}. ${data.map(item=>item.label+': '+formatValue(item.value)).join(', ')}`}>
  {[.25,.5,.75,1].map(scale=><polygon key={scale} points={polygon(scale)} className="va-radar-grid"/>)}
  {data.map((item,i)=>{const [x,y]=position(i);return <line key={i} x1={center} y1={center} x2={x} y2={y} className="va-radar-grid"/>})}
  <polygon points={data.map((item,i)=>position(i,clamp(item.value/upper,0,1)).join(',')).join(' ')} className="va-radar-area"/>
  {data.map((item,i)=>{const [x,y]=position(i,1.2);return <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle">{item.label}</text>})}
 </svg>;
}
export function ApplicationChart({data=[],type='line',label='Chart',max,size='md',formatValue=numberFormat.format,className,...props}){
 const rows=dataRows(data);
 return <div className={cx('va-chart',className)} data-type={type} {...props}>{rows.length===0?<Body size="sm">No chart data</Body>:type==='donut'?<DonutChart data={rows} label={label} formatValue={formatValue} size={size}/>:type==='radar'?<RadarChart data={rows} max={max} label={label} formatValue={formatValue}/>:<AxisChart data={rows} max={max} type={type} label={label} formatValue={formatValue}/>}</div>;
}
export function ChartCard({title,description,actions,data,type='line',max,size,formatValue,className,...props}){
 return <ApplicationCard className={cx('va-chart-card',className)} header={<ApplicationHeader variant="card" title={title} description={description} actions={actions}/>} {...props}><ApplicationChart data={data} type={type} max={max} size={size} formatValue={formatValue} label={typeof title==='string'?title:'Chart'}/></ApplicationCard>;
}

export function ApplicationTable({title,description,columns,rows=[],getRowKey=row=>row.id,searchable=true,searchKeys,selectable=false,pageSize=5,striped=false,actions,filters,className,...props}){
 const [query,setQuery]=useState(''),[page,setPage]=useState(1),[selected,setSelected]=useState([]);
 const pageLength=Math.max(1,Math.floor(pageSize)||1);
 const filtered=useMemo(()=>{const keyword=query.trim().toLowerCase();if(!keyword)return rows;return rows.filter(row=>(searchKeys||columns.map(col=>col.key)).some(key=>String(row[key]??'').toLowerCase().includes(keyword)));},[rows,query,columns,searchKeys]);
 const count=Math.max(1,Math.ceil(filtered.length/pageLength));const activePage=clamp(page,1,count);const offset=(activePage-1)*pageLength;
 const visible=filtered.slice(offset,offset+pageLength);

 const tableColumns=selectable?[{key:'select',label:null,type:'checkbox',width:56},...columns]:columns;
 return <ApplicationCard className={cx('va-data-table',className)} flush header={<ApplicationHeader variant="card" title={title} description={description} actions={actions}>{(searchable||filters||selected.length>0)&&<div className="va-table-toolbar">{searchable&&<TextInput icon="Search" placeholder="Search records" aria-label="Search records" value={query} onChange={event=>{setQuery(event.target.value);setPage(1);}}/>}{filters}<div className="va-table-selected">{selected.length>0&&<Text variant="body-sm-medium">{selected.length} selected</Text>}</div></div>}</ApplicationHeader>} footer={<ApplicationFooter summary={<Body size="sm">{filtered.length?`${offset+1}–${Math.min(offset+pageLength,filtered.length)} of ${filtered.length} records`:'0 records'}</Body>} actions={<Pagination page={activePage} count={count} onlyIcon onChange={setPage}/>}/>} {...props}>
  {visible.length?<Table bordered={false} radius="none" columns={tableColumns} rows={visible} striped={striped} selectionColumn={selectable?'select':undefined} selectedRowKeys={selected} onSelectionChange={setSelected} getRowKey={getRowKey}/>:<div className="va-table-empty"><Icon name="Search" size={24}/><Heading as="h3" size="lg">No results</Heading><Body size="sm">Try a different search.</Body></div>}
 </ApplicationCard>;
}

export function ApplicationSidebar({sections=[],footerItems=[],active,onChange,workspace,profile,secondaryItems=[],secondaryLabel,secondaryActive,onSecondaryChange,collapsed:controlledCollapsed,defaultCollapsed=false,onCollapseChange,className,...props}){
 const [localCollapsed,setLocalCollapsed]=useState(defaultCollapsed),[mobileOpen,setMobileOpen]=useState(false);const collapsed=controlledCollapsed??localCollapsed;const split=secondaryItems.length>0;
 const toggleCollapsed=()=>{if(controlledCollapsed===undefined)setLocalCollapsed(!collapsed);onCollapseChange?.(!collapsed);};
 const navItems=(items=[])=>items.map(item=><button type="button" key={item.value} className="va-sidebar-link" data-active={item.value===active} aria-current={item.value===active?'page':undefined} aria-label={item.label} title={collapsed?item.label:undefined} onClick={()=>{onChange?.(item.value);item.onClick?.();setMobileOpen(false);}}>{item.icon&&<Icon name={item.icon} size={20}/>}<span>{item.label}</span>{item.badge&&<Badge size="sm" borderless>{item.badge}</Badge>}</button>);
 return <aside className={cx('va-sidebar',className)} data-collapsed={collapsed} data-split={split} data-mobile-open={mobileOpen} {...props}>
  <div className="va-sidebar-mobile"><Logo size="xs" color="brand"/><IconButton size="sm" icon={mobileOpen?'XAlphabet':'Sidebar'} label={mobileOpen?'Close navigation':'Open navigation'} variant="ghost-secondary" aria-expanded={mobileOpen} onClick={()=>setMobileOpen(!mobileOpen)}/></div>
  <div className="va-sidebar-panel"><div className="va-sidebar-primary"><div className="va-sidebar-top"><div className="va-sidebar-brand"><Logo size="xs" onlyIcon={collapsed||split} color="brand"/><IconButton size="sm" icon="Sidebar" label={collapsed?'Expand sidebar':'Collapse sidebar'} variant="ghost-secondary" aria-expanded={!collapsed} onClick={toggleCollapsed}/></div>
   {workspace&&<div className="va-sidebar-workspace">{workspace}</div>}
   <nav className="va-sidebar-groups" aria-label="Workspace">{sections.map((section,i)=><div className="va-sidebar-group" key={section.id??i}>{section.label&&<Text variant="body-xs-medium" className="va-sidebar-group-label">{section.label}</Text>}<div className="va-sidebar-links">{navItems(section.items)}</div></div>)}</nav></div>
   <div className="va-sidebar-bottom">{footerItems.length>0&&<div className="va-sidebar-links">{navItems(footerItems)}</div>}{profile&&<div className="va-sidebar-profile">{profile}</div>}</div></div>
   {split&&!collapsed&&<nav className="va-sidebar-secondary" aria-label="Section navigation">{secondaryLabel&&<Text variant="body-md-medium">{secondaryLabel}</Text>}<div className="va-sidebar-links">{secondaryItems.map(item=><button key={item.value} type="button" className="va-sidebar-link" data-active={item.value===secondaryActive} aria-current={item.value===secondaryActive?'page':undefined} onClick={()=>{onSecondaryChange?.(item.value);item.onClick?.();setMobileOpen(false)}}>{item.icon&&<Icon name={item.icon} size={20}/>}<span>{item.label}</span>{item.badge&&<Badge size="sm" borderless>{item.badge}</Badge>}</button>)}</div></nav>}
  </div>
 </aside>;
}
export function ApplicationShell({sidebar,header,children,className,...props}){
 const content=React.Children.toArray(children);
 const pageHeader=header||(React.isValidElement(content[0])&&content[0].type===ApplicationHeader?content.shift():null);
 const leadContent=pageHeader?content.shift():null;
 return <div className="va-shell-container"><div className={cx('va-shell',className)} {...props}>{sidebar}<main className="va-shell-main">{pageHeader&&<div className="va-shell-lead">{pageHeader}{leadContent}</div>}{content}</main></div></div>;
}
export function ApplicationDialog({title,description,icon,tone,children,actions,open,onClose,inline=false,className,...props}){
 return <Modal inline={inline} open={open} onClose={onClose} title={title} variant="left-align" tone={tone} icon={icon} className={className} {...props} data-application-dialog="true">
  <div className="va-dialog-content">{(description||children)&&<div className="va-dialog-details">{description&&<Body size="sm">{description}</Body>}{children}</div>}{actions&&<div className="va-actions va-dialog-actions">{actions}</div>}</div>
 </Modal>;
}
export function AuthenticationCard({title,description,children,actions,footer,brand=<Logo size="sm"/>,layout='page',className,...props}){
 return <section className={cx('va-auth-card',className)} data-layout={layout} {...props}><div className="va-auth-brand">{brand}</div><div className="va-auth-heading"><Heading as="h1" size="3xl">{title}</Heading>{description&&<Body size="md">{description}</Body>}</div><div className="va-auth-form">{children}</div>{actions&&<div className="va-auth-actions">{actions}</div>}{footer&&<div className="va-auth-footer">{footer}</div>}</section>;
}
