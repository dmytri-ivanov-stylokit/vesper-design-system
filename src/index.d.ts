import type { ElementType, ButtonHTMLAttributes, ComponentPropsWithoutRef, ForwardRefExoticComponent, InputHTMLAttributes, ReactNode, RefAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

export type Theme = 'Light' | 'Dark';
export type Corner = 'Circular' | 'Rounded';
export type Radius = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full';
export const radiusTokens: readonly Radius[];
export function RadiusScope(props: {radius?: Radius | 'default';children:ReactNode}): ReactNode;
export type Tone = 'default' | 'info' | 'success' | 'warning' | 'critical';
export type Size = 'sm' | 'md' | 'lg';
export type CompactSize = 'xs' | Size;
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type ComponentColor = 'gray' | 'brand' | 'info' | 'warning' | 'critical' | 'success';
export type HeadingSize = '6xl' | '5xl' | '4xl' | '3xl' | '2xl' | 'xl' | 'lg' | 'md' | 'sm';
export type BodySize = 'lg' | 'md' | 'sm' | 'xs' | '2xs';
export type ParagraphSize = 'lg' | 'md' | 'sm' | 'xs';
export function Paragraph(props: ComponentPropsWithoutRef<'p'> & {as?:ElementType;size?:ParagraphSize;emphasis?:'medium'}): ReactNode;
export type TextStyle = `paragraph-${ParagraphSize}${''|'-medium'}` | 'heading-6xl' | 'heading-5xl' | 'heading-4xl' | 'heading-3xl' | 'heading-2xl' | 'heading-xl' | 'heading-lg' | 'heading-md' | 'heading-sm' | 'body-lg' | 'body-lg-medium' | 'body-md' | 'body-md-medium' | 'body-md-underline' | 'body-sm' | 'body-sm-medium' | 'body-sm-underline' | 'body-sm-uppercase' | 'body-xs' | 'body-xs-medium' | 'body-xs-underline' | 'body-xs-uppercase' | 'body-2xs' | 'body-2xs-medium' | 'body-2xs-uppercase';
export type FigmaTextStyle = `Paragraph ${ParagraphSize}${''|' | medium'}` | 'Heading 6xl' | 'Heading 5xl' | 'Heading 4xl' | 'Heading 3xl' | 'Heading 2xl' | 'Heading xl' | 'Heading lg' | 'Heading md' | 'Heading sm' | 'Body lg' | 'Body lg | medium' | 'Body md' | 'Body md | medium' | 'Body md | underline' | 'Body sm' | 'Body sm | medium' | 'Body sm | underline' | 'Body sm | uppercase' | 'Body xs' | 'Body xs | medium' | 'Body xs | underline' | 'Body xs | UPPERCASE' | 'Body 2xs' | 'Body 2xs | medium' | 'Body 2xs | UPPERCASE';
export interface TextStyleDefinition { name:string; sourceName:string; sourceId:string; family:string; weight:number; size:number; lineHeight:number; letterSpacing:number; transform:string; decoration:string }
export const textStyles: Record<TextStyle,TextStyleDefinition>;
export const componentVariants: Record<string,Record<string,{count:number;options:Record<string,string[]>;sizes:Record<string,{widths:number[];heights:number[]}>}>>;
export function Text(props: ComponentPropsWithoutRef<'span'> & { as?: ElementType; variant?: TextStyle | FigmaTextStyle }): ReactNode;
export function Heading(props: ComponentPropsWithoutRef<'h2'> & {as?:ElementType;size?:HeadingSize}): ReactNode;
export function Body(props: ComponentPropsWithoutRef<'p'> & {as?:ElementType;size?:BodySize;emphasis?:'medium'|'underline'|'uppercase'}): ReactNode;

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'ghost' | 'link' | 'link-color' | 'link-inverse';
export type IconButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'ghost' | 'ghost-color' | 'ghost-secondary';
export type IconName = string;
export interface ProviderProps extends ComponentPropsWithoutRef<'div'> { theme?: Theme; corner?: Corner }
export function DesignSystemProvider(props: ProviderProps): ReactNode;
export function useDesignSystem(): { theme: Theme; corner: Corner };
export const iconNames: string[];
export const iconData: Record<string,{category:string;svg:string}>;
export interface IconProps extends ComponentPropsWithoutRef<'span'> { name: IconName; size?: number; title?: string }
export function Icon(props: IconProps): ReactNode;
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: ButtonVariant; size?: Size; tone?: Tone; icon?: IconName; endIcon?: IconName; loading?: boolean }
export const Button: ForwardRefExoticComponent<ButtonProps & RefAttributes<HTMLButtonElement>>;
export const IconButton: ForwardRefExoticComponent<Omit<ButtonProps,"size"|"variant"> & { icon: IconName; label: string; size?: CompactSize; variant?: IconButtonVariant } & RefAttributes<HTMLButtonElement>>;
export interface BadgeProps extends ComponentPropsWithoutRef<'span'> { tone?: Tone; icon?: IconName; endIcon?:IconName; color?:ComponentColor; size?:Size; strong?:boolean; borderless?:boolean }
export function Badge(props: BadgeProps): ReactNode;
export function CounterBadge(props: Omit<BadgeProps,"size"> & {size?:"sm"}): ReactNode;
export interface AvatarProps extends ComponentPropsWithoutRef<'span'> { src?: string; alt?: string; name?: string; initials?:string; size?: number | AvatarSize; status?:"online"|"away"|"busy"|"offline"|"verified" }
export function Logo(props: ComponentPropsWithoutRef<"svg"> & {size?:"xs"|"sm"|"md"|"lg"|"xl"|"2xl"|"3xl";color?:"brand"|"gray-900"|"gray-400"|"white";onlyIcon?:boolean}):ReactNode;
export function Avatar(props: AvatarProps): ReactNode;
export function AvatarGroup(props: ComponentPropsWithoutRef<"span"> & {items:AvatarProps[];size?:"sm"|"md"|"lg";max?:number;overflowCount?:number}): ReactNode;
export interface StringChangeProps { onValueChange?:(value:string)=>void }
export interface FieldProps { label?: ReactNode; hint?: ReactNode; error?: ReactNode; id?: string; required?: boolean }
export function Field(props: FieldProps & { children: ReactNode }): ReactNode;
export const TextInput: ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>,'size'|'prefix'|'onCopy'> & FieldProps & StringChangeProps & { icon?: IconName | null; endIcon?: IconName; size?: Size;prefix?:ReactNode;suffix?:ReactNode;currency?:string;currencyOptions?:string[];onCurrencyChange?:(value:string)=>void;onCopy?:(value:string)=>void; variant?:'custom'|'email'|'password'|'share-link'|'yourdomain'|'website'|'date'|'amount'|'price' } & RefAttributes<HTMLInputElement>>;
export const TextArea: ForwardRefExoticComponent<TextareaHTMLAttributes<HTMLTextAreaElement> & FieldProps & StringChangeProps & RefAttributes<HTMLTextAreaElement>>;
type SelectFocusProps = Pick<InputHTMLAttributes<HTMLSelectElement | HTMLButtonElement>,'onFocus'|'onBlur'>;
export const Select: ForwardRefExoticComponent<Omit<SelectHTMLAttributes<HTMLSelectElement>,keyof SelectFocusProps> & SelectFocusProps & FieldProps & StringChangeProps & { options?: Array<string|{value:string;label:ReactNode;disabled?:boolean;icon?:IconName;avatar?:AvatarProps}>;placeholder?:string;icon?:IconName;defaultOpen?:boolean } & RefAttributes<HTMLSelectElement>>;
export type LabelControlProps = InputHTMLAttributes<HTMLInputElement> & {onCheckedChange?:(checked:boolean)=>void;helpText?:ReactNode;labelPosition?:"left"|"right"};
export const Checkbox: ForwardRefExoticComponent<LabelControlProps & {indeterminate?:boolean} & RefAttributes<HTMLInputElement>>;
export const Radio: ForwardRefExoticComponent<LabelControlProps & RefAttributes<HTMLInputElement>>;
export const Toggle: ForwardRefExoticComponent<LabelControlProps & {variant?:"simple"|"with-icon"|"with-text"} & RefAttributes<HTMLInputElement>>;
export function ProgressBar(props: ComponentPropsWithoutRef<'div'> & { value?:number;max?:number;label?:string;showValue?:boolean;tooltip?:"none"|"top"|"bottom" }): ReactNode;
export const tagLayouts: Record<string,{height:number;paddingLeft:number;paddingRight:number;paddingTop:number;paddingBottom:number;gap:number;leadingSize:number;removeSize:number;fontSize:number;lineHeight:number;weight:number;sourceWidth:number;sourceLabel:string;labelWidth:number}>;
export function Tag(props: ComponentPropsWithoutRef<'span'> & { tone?:Tone;color?:ComponentColor;size?:Size;selected?:boolean;borderless?:boolean;icon?:IconName;avatar?:AvatarProps;removable?:boolean;removeDisabled?:boolean;removeLabel?:string;onRemove?:()=>void }): ReactNode;
export function Tooltip(props: { children?:ReactNode;content:ReactNode;description?:ReactNode;open?:boolean;disabled?:boolean;triggerLabel?:string;position?:"top-left"|"top-center"|"top-right"|"bottom-left"|"bottom-center"|"bottom-right"|"left-center"|"right-center" }): ReactNode;
export interface NavItem { value:string;label:string;icon?:IconName;badge?:ReactNode;dropdown?:boolean;items?:Array<{value:string;label:string;icon?:IconName;disabled?:boolean}> }
export function Tabs(props: Omit<ComponentPropsWithoutRef<'div'>,'onChange'> & { items:Array<NavItem & {tabId?:string;panelId?:string;disabled?:boolean}>;value?:string;defaultValue?:string;variant?:"borderless"|"underline-gray"|"underline-brand"|"secondary-button";panel?:boolean;disabled?:boolean;fullWidth?:boolean;onChange?:(value:string)=>void }): ReactNode;
export interface AlertProps extends Omit<ComponentPropsWithoutRef<'div'>,'title'> { title?:ReactNode;tone?:Tone;color?:ComponentColor;borderless?:boolean;actions?:ReactNode;onClose?:()=>void }
export function Alert(props: AlertProps): ReactNode;
export function Accordion(props: ComponentPropsWithoutRef<'div'> & {items:Array<{id?:string;title:ReactNode;content:ReactNode;open?:boolean}>;underline?:boolean;borderless?:boolean}): ReactNode;
export function Breadcrumb(props: ComponentPropsWithoutRef<'nav'> & {items:Array<{label:string;href?:string;icon?:string;home?:boolean;current?:boolean;onClick?:()=>void;id?:string}>;padding?:boolean;borderless?:boolean}): ReactNode;
export function DatePickerMenu(props: ComponentPropsWithoutRef<'div'> & {value?:string;endValue?:string;range?:boolean;compact?:boolean;breakpoint?:"desktop"|"mobile";min?:string;max?:string;onApply?:(start:string,end?:string)=>void;onCancel?:()=>void}): ReactNode;
export function Datepicker(props: Omit<InputHTMLAttributes<HTMLInputElement>,'size'|'value'|'defaultValue'> & FieldProps & {value?:string;defaultValue?:string;endValue?:string;defaultEndValue?:string;range?:boolean;compact?:boolean;placement?:"auto"|"bottom";breakpoint?:"desktop"|"mobile";trigger?:"input"|"button";onValueChange?:(value:string)=>void;onRangeChange?:(value:{start:string;end?:string})=>void}): ReactNode;
export function Divider(props: ComponentPropsWithoutRef<'div'> & {variant?:"label"|"title"|"icon";icon?:IconName;align?:"left"|"center"}): ReactNode;
export function Pagination(props: Omit<ComponentPropsWithoutRef<'nav'>,'onChange'> & {page?:number;count?:number;breakpoint?:"desktop"|"mobile";onlyIcon?:boolean;summary?:ReactNode;onChange?:(page:number)=>void}): ReactNode;
export function Step(props: ComponentPropsWithoutRef<'ol'> & {items:Array<ReactNode|{title:ReactNode;description?:ReactNode}>;current?:number;size?:Size;orientation?:"horizontal"|"vertical";text?:boolean;onChange?:(index:number)=>void}): ReactNode;
export interface MenuItem {label:string;value?:string;icon?:IconName;endIcon?:IconName;description?:ReactNode;critical?:boolean;badge?:ReactNode;shortcut?:ReactNode;disabled?:boolean;onClick?:()=>void}
export function Menu(props: Omit<ComponentPropsWithoutRef<'div'>,'onSelect'> & {items?:MenuItem[];sections?:Array<{id?:string;label?:ReactNode;items:MenuItem[]}>;heading?:ReactNode|{label:ReactNode;avatar:AvatarProps};onSelect?:(value:string)=>void}): ReactNode;
export function Dropdown(props: Omit<ComponentPropsWithoutRef<'div'>,'onSelect'> & {disabled?:boolean;onSelect?:(value:string)=>void;label?:string;items?:MenuItem[];sections?:Array<{id?:string;label?:ReactNode;items:MenuItem[]}>;heading?:ReactNode|{label:ReactNode;avatar:AvatarProps};type?:'button'|'icon-button'|'avatar';icon?:IconName;avatar?:AvatarProps;defaultOpen?:boolean;open?:boolean;onOpenChange?:(open:boolean)=>void}): ReactNode;
export function FlyoutMenu(props: Omit<ComponentPropsWithoutRef<'div'>,'onSelect'> & {label?:string;items?:MenuItem[];sections?:Array<{id?:string;label?:ReactNode;items:MenuItem[]}>;columns?:1|2|3;breakpoint?:"desktop"|"mobile";inline?:boolean;onSelect?:(value:string)=>void}):ReactNode;
export function Navigation(props: Omit<ComponentPropsWithoutRef<'nav'>,'onChange'> & {items:NavItem[];active?:string;size?:Size;breakpoint?:"auto"|"desktop"|"tablet"|"mobile";padding?:boolean;brand?:ReactNode;actions?:ReactNode;menuOpen?:boolean;defaultOpen?:boolean;onMenuChange?:(open:boolean)=>void;onChange?:(value:string)=>void}): ReactNode;
export function SidebarNavigation(props: Omit<ComponentPropsWithoutRef<'div'>,'onChange'> & {items?:NavItem[];sections?:Array<{id?:string;label?:ReactNode;items:NavItem[]}>;footerItems?:NavItem[];active?:string;breakpoint?:"auto"|"desktop"|"mobile";padding?:boolean;brand?:ReactNode;menuOpen?:boolean;defaultOpen?:boolean;onMenuChange?:(open:boolean)=>void;onChange?:(value:string)=>void}):ReactNode;
export function NavigationMenuButton(props: ButtonProps): ReactNode;
export function FileUploader(props: Omit<ComponentPropsWithoutRef<'label'>,'onChange'> & {onChange?:(files:File[])=>void;accept?:string;multiple?:boolean;disabled?:boolean;error?:boolean;hint?:ReactNode}): ReactNode;
export function FileProgressCard(props:ComponentPropsWithoutRef<'div'> & {name?:string;detail?:string;progress?:number;complete?:boolean;failed?:boolean;paused?:boolean;onPause?:()=>void;onRemove?:()=>void;onRetry?:()=>void;onDownload?:()=>void}):ReactNode;
export function Table<T extends Record<string,unknown>>(props: ComponentPropsWithoutRef<'table'> & {columns:Array<{key:string;label:ReactNode;width?:number;type?:"heading"|"badge"|"description"|"text"|"left-icon"|"checkbox";badgeColors?:Record<string,ComponentColor>;render?:(row:T)=>ReactNode}>;rows:T[];bordered?:boolean;radius?:Radius;selectable?:boolean;rowActions?:(row:T,index:number)=>ReactNode;striped?:boolean;selectionColumn?:string;selectedRowKeys?:Array<string|number>;defaultSelectedRowKeys?:Array<string|number>;onSelectionChange?:(keys:Array<string|number>)=>void;getRowKey?:(row:T,index:number)=>string|number}): ReactNode;
export function Modal(props: Omit<ComponentPropsWithoutRef<'dialog'>,'title'> & {open:boolean;inline?:boolean;title?:ReactNode;onClose?:()=>void;footer?:ReactNode;tone?:Tone;icon?:IconName;variant?:"simple"|"left-align";breakpoint?:"desktop"|"mobile"}): ReactNode;
export function Banner(props: Omit<AlertProps,'tone'> & {tone?:Tone|'brand'|'gray';icon?:IconName;action?:ReactNode;fullWidth?:boolean;breakpoint?:"desktop"|"mobile"}): ReactNode;
export function Rating(props: Omit<ComponentPropsWithoutRef<'div'>,'onChange'> & {value?:number;defaultValue?:number;disabled?:boolean;max?:number;onChange?:(value:number)=>void}): ReactNode;
export function InlineText(props: BadgeProps & {error?:boolean;disabled?:boolean}): ReactNode;
export const InlineLabel: typeof InlineText;
export function Toast(props: AlertProps & {variant?:"simple"|"left-action";action?:ReactNode;breakpoint?:"desktop"|"mobile";inline?:boolean}): ReactNode;

export const CloseButton: ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {color?:ComponentColor|"on color";label?:string} & RefAttributes<HTMLButtonElement>>;
export const stepLayouts: Record<string,{width:number;height:number;itemWidth:number;itemHeight:number;circle:number;padding:number[];gap:number;connector:{x:number;y:number;width:number;height:number}}> ;
export const toastLayouts: Record<string,{width:number;height:number;padding:number[];gap:number;actions:{width:number;height:number;gap:number}}> ;

/** Application components composed from Vesper primitives. */
export interface ApplicationCardProps extends ComponentPropsWithoutRef<'section'> {header?:ReactNode;footer?:ReactNode;compact?:boolean;flush?:boolean}
export function ApplicationCard(props:ApplicationCardProps):ReactNode;
export interface ApplicationHeaderProps extends Omit<ComponentPropsWithoutRef<'header'>,'title'> {title:ReactNode;description?:ReactNode;actions?:ReactNode;leading?:ReactNode;badge?:ReactNode;variant?:'page'|'section'|'card';divider?:boolean}
export function ApplicationHeader(props:ApplicationHeaderProps):ReactNode;
export function ApplicationFooter(props:ComponentPropsWithoutRef<'footer'> & {summary?:ReactNode;actions?:ReactNode}):ReactNode;
export interface ActionPanelProps extends Omit<ComponentPropsWithoutRef<'section'>,'title'> {title:ReactNode;description?:ReactNode;actions?:ReactNode;layout?:'stacked'|'inline';tone?:Tone}
export function ActionPanel(props:ActionPanelProps):ReactNode;
export interface StackedListItem {id?:string|number;title:ReactNode;description?:ReactNode;avatar?:AvatarProps;icon?:IconName;leading?:ReactNode;metadata?:ReactNode;action?:ReactNode}
export function StackedList(props:ComponentPropsWithoutRef<'ul'> & {items:StackedListItem[];density?:'default'|'dense'|'relaxed';divided?:boolean}):ReactNode;
export interface RadioCardOption {value:string;label:ReactNode;description?:ReactNode;detail?:ReactNode;icon?:IconName;trailing?:ReactNode;disabled?:boolean}
export interface RadioCardGroupProps extends Omit<ComponentPropsWithoutRef<'fieldset'>,'onChange'> {name?:string;label?:ReactNode;options:RadioCardOption[];value?:string;defaultValue?:string;onChange?:(value:string)=>void;layout?:'list'|'grid';density?:'standard'|'compact'}
export function RadioCardGroup(props:RadioCardGroupProps):ReactNode;
export interface ApplicationNotificationProps extends Omit<ComponentPropsWithoutRef<'article'>,'title'> {title:ReactNode;description?:ReactNode;icon?:IconName;avatar?:AvatarProps;tone?:Tone;actions?:ReactNode;variant?:'simple'|'inline'|'split'|'below';onDismiss?:()=>void}
export function ApplicationNotification(props:ApplicationNotificationProps):ReactNode;
export interface MetricCardProps extends ComponentPropsWithoutRef<'section'> {label:ReactNode;value:ReactNode;icon?:IconName;badge?:ReactNode;change?:ReactNode;trend?:'positive'|'negative'|'neutral';helper?:ReactNode;series?:number[];progress?:number;actions?:ReactNode;variant?:'standard'|'badge'|'icon'|'value-first'|'progress';compact?:boolean}
export function MetricCard(props:MetricCardProps):ReactNode;
export function Sparkline(props:Omit<ComponentPropsWithoutRef<'svg'>,'values'> & {values:number[];tone?:'brand'|'critical';label?:string}):ReactNode;
export type ChartDatum = number|{label:string;value:number;series?:number[]};
export interface ApplicationChartProps extends ComponentPropsWithoutRef<'div'> {data:ChartDatum[];type?:'line'|'bar'|'donut'|'radar';label?:string;max?:number;size?:'xs'|'sm'|'md';formatValue?:(value:number)=>string}
export function ApplicationChart(props:ApplicationChartProps):ReactNode;
export function ChartCard(props:Omit<ApplicationCardProps,'header'|'title'> & {title:ReactNode;description?:ReactNode;actions?:ReactNode;data:ChartDatum[];type?:ApplicationChartProps['type'];max?:number;size?:ApplicationChartProps['size'];formatValue?:(value:number)=>string}):ReactNode;
export type ApplicationTableColumn<T>={key:string;label:ReactNode;width?:number;type?:'heading'|'badge'|'description'|'text'|'left-icon'|'checkbox';render?:(row:T)=>ReactNode};
export function ApplicationTable<T extends Record<string,unknown>>(props:Omit<ApplicationCardProps,'title'|'header'|'footer'> & {title:ReactNode;description?:ReactNode;columns:ApplicationTableColumn<T>[];rows:T[];getRowKey?:(row:T)=>string|number;searchable?:boolean;searchKeys?:string[];selectable?:boolean;pageSize?:number;striped?:boolean;actions?:ReactNode;filters?:ReactNode}):ReactNode;
export interface ApplicationNavItem {value:string;label:string;icon?:IconName;badge?:ReactNode;onClick?:()=>void}
export interface ApplicationSidebarProps extends Omit<ComponentPropsWithoutRef<'aside'>,'onChange'> {sections?:Array<{id?:string;label?:ReactNode;items:ApplicationNavItem[]}>;footerItems?:ApplicationNavItem[];active?:string;onChange?:(value:string)=>void;workspace?:ReactNode;profile?:ReactNode;secondaryItems?:ApplicationNavItem[];secondaryLabel?:ReactNode;secondaryActive?:string;onSecondaryChange?:(value:string)=>void;collapsed?:boolean;defaultCollapsed?:boolean;onCollapseChange?:(collapsed:boolean)=>void}
export function ApplicationSidebar(props:ApplicationSidebarProps):ReactNode;
export function ApplicationShell(props:ComponentPropsWithoutRef<'div'> & {sidebar?:ReactNode;header?:ReactNode}):ReactNode;
export interface ApplicationDialogProps extends Omit<ComponentPropsWithoutRef<'dialog'>,'title'> {title:ReactNode;description?:ReactNode;icon?:IconName;tone?:Tone;actions?:ReactNode;open:boolean;inline?:boolean;onClose?:()=>void}
export function ApplicationDialog(props:ApplicationDialogProps):ReactNode;
export function AuthenticationCard(props:Omit<ComponentPropsWithoutRef<'section'>,'title'> & {title:ReactNode;description?:ReactNode;actions?:ReactNode;footer?:ReactNode;brand?:ReactNode;layout?:'page'|'dialog'}):ReactNode;

export interface ChoiceOption {label:string; value:string; icon?:IconName; disabled?:boolean}
export type Choices=Array<string|ChoiceOption>;
export interface ValueProps<T> {value?:T;defaultValue?:T;onChange?:(value:T)=>void;name?:string;disabled?:boolean}
interface PopupProps {label:string;open?:boolean;defaultOpen?:boolean;onOpenChange?:(open:boolean)=>void;inline?:boolean;disabled?:boolean;align?:'start'|'end'}
interface PanelProps {open:boolean;onClose?:()=>void;inline?:boolean}
interface DataField {label:string;error?:ReactNode;hint?:ReactNode;required?:boolean}
interface SearchProps extends DataField {options:Choices;placeholder?:string;empty?:string;inline?:boolean;open?:boolean;defaultOpen?:boolean;onOpenChange?:(open:boolean)=>void}
export function Skeleton(props:{lines?:number;avatar?:boolean;animated?:boolean;label?:string}):ReactNode;
export function Spinner(props:{size?:Size;label?:string;showLabel?:boolean;brand?:boolean}):ReactNode;
export function EmptyState(props:{title:ReactNode;description?:ReactNode;icon?:IconName|null;action?:ReactNode}):ReactNode;
export function Drawer(props:PanelProps & {side?:'left'|'right'|'bottom';title:ReactNode;children?:ReactNode;footer?:ReactNode}):ReactNode;
export function Popover(props:PopupProps & {title?:ReactNode;children:ReactNode}):ReactNode;
export function ContextMenu(props:PopupProps & {items:MenuItem[];onSelect?:(value:string)=>void}):ReactNode;
export function CommandMenu(props:PanelProps & {title?:string;placeholder?:string;empty?:string;items:Array<ChoiceOption & {shortcut?:string;onClick?:()=>void}>;onSelect?:(value:string)=>void}):ReactNode;
export function Combobox(props:SearchProps & ValueProps<string>):ReactNode;
export function MultiSelect(props:SearchProps & ValueProps<string[]>):ReactNode;
export function NumberInput(props:DataField & ValueProps<number|null> & {min?:number;max?:number;step?:number}):ReactNode;
export function OTPInput(props:Partial<DataField> & ValueProps<string> & {length?:number;masked?:boolean;onComplete?:(code:string)=>void}):ReactNode;
export function Slider(props:ValueProps<number> & {label:string;min?:number;max?:number;step?:number;showValue?:boolean;suffix?:string}):ReactNode;
export function SegmentedControl(props:ValueProps<string> & {label:string;options:Choices;fullWidth?:boolean}):ReactNode;
export function TimePicker(props:Partial<DataField> & ValueProps<string> & {min?:string;max?:string;step?:number}):ReactNode;
