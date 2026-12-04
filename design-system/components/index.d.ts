import type * as React from 'react';

export interface LogoProps { size?: number; wordmark?: boolean; onHero?: boolean; className?: string; children?: React.ReactNode }
export declare function Logo(props: LogoProps): React.ReactElement;
export interface IconProps { name: string; size?: 'sm' | 'md'; label?: string; className?: string; className?: string; children?: React.ReactNode }
export declare function Icon(props: IconProps): React.ReactElement;
export interface ButtonProps { variant?: 'primary' | 'secondary' | 'ghost' | 'now' | 'danger' | 'onHero'; size?: 'sm' | 'lg'; icon?: string; block?: boolean; className?: string; children?: React.ReactNode }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface IconButtonProps { icon: string; label: string; dot?: boolean; size?: 'lg'; className?: string; children?: React.ReactNode }
export declare function IconButton(props: IconButtonProps): React.ReactElement;
export interface ChipProps { tone?: 'neutral' | 'brand' | 'now' | 'now-solid' | 'ok' | 'danger'; icon?: string; className?: string; children?: React.ReactNode }
export declare function Chip(props: ChipProps): React.ReactElement;
export interface AvatarProps { name: string; color?: 'p1' | 'p2' | 'p3' | 'p4' | 'p5'; size?: 'sm' | 'lg'; className?: string; children?: React.ReactNode }
export declare function Avatar(props: AvatarProps): React.ReactElement;
export interface CardProps { title?: string; count?: string | number; action?: string; href?: string; tone?: 'plain' | 'now' | 'inset' | 'hero'; flush?: boolean; className?: string; children?: React.ReactNode }
export declare function Card(props: CardProps): React.ReactElement;
export interface RowListProps { children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function RowList(props: RowListProps): React.ReactElement;
export interface RowProps { title: React.ReactNode; meta?: React.ReactNode; lead?: React.ReactNode; end?: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function Row(props: RowProps): React.ReactElement;
export interface EventRowProps { time: string; title: string; who?: string; color?: string; meta?: string; countdown?: string; className?: string; children?: React.ReactNode }
export declare function EventRow(props: EventRowProps): React.ReactElement;
export interface BillRowProps { month: string; day: string; title: string; meta?: string; amount: string; status?: string; tone?: string; late?: boolean; className?: string; children?: React.ReactNode }
export declare function BillRow(props: BillRowProps): React.ReactElement;
export interface TodoRowProps { title: string; meta?: string; action?: string; onAction?: () => void; className?: string; children?: React.ReactNode }
export declare function TodoRow(props: TodoRowProps): React.ReactElement;
export interface CheckItemProps { label: string; qty?: string; meta?: string; done?: boolean; onChange?: (done: boolean) => void; className?: string; children?: React.ReactNode }
export declare function CheckItem(props: CheckItemProps): React.ReactElement;
export interface DateBlockProps { month: string; day: string; late?: boolean; className?: string; children?: React.ReactNode }
export declare function DateBlock(props: DateBlockProps): React.ReactElement;
export interface StatProps { value: string; label: string; className?: string; children?: React.ReactNode }
export declare function Stat(props: StatProps): React.ReactElement;
export interface StatGroupProps { children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function StatGroup(props: StatGroupProps): React.ReactElement;
export interface KickerProps { children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function Kicker(props: KickerProps): React.ReactElement;
export interface NowLineProps { time: string; className?: string; children?: React.ReactNode }
export declare function NowLine(props: NowLineProps): React.ReactElement;
export interface ProgressProps { value: number; label?: string; className?: string; children?: React.ReactNode }
export declare function Progress(props: ProgressProps): React.ReactElement;
export interface FieldProps { label: string; hint?: string; children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function Field(props: FieldProps): React.ReactElement;
export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
export declare function Input(props: InputProps): React.ReactElement;
export interface InputRowProps { icon?: string; placeholder?: string; className?: string; children?: React.ReactNode }
export declare function InputRow(props: InputRowProps): React.ReactElement;
export interface SegmentedProps { options: string[]; value?: string; label?: string; onChange?: (v: string) => void; className?: string; children?: React.ReactNode }
export declare function Segmented(props: SegmentedProps): React.ReactElement;
export interface SwitchProps { label: string; on?: boolean; onChange?: (on: boolean) => void; className?: string; children?: React.ReactNode }
export declare function Switch(props: SwitchProps): React.ReactElement;
export interface BannerProps { title?: string; tone?: 'info' | 'now'; icon?: string; action?: React.ReactNode; children?: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function Banner(props: BannerProps): React.ReactElement;
export interface ToastProps { icon?: string; action?: string; onAction?: () => void; children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function Toast(props: ToastProps): React.ReactElement;
export interface EmptyStateProps { title: string; icon?: string; action?: React.ReactNode; children?: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;
export interface PageHeaderProps { title: string; eyebrow?: string; actions?: React.ReactNode; size?: 'title' | 'display'; unread?: boolean; notifications?: boolean; className?: string; children?: React.ReactNode }
export declare function PageHeader(props: PageHeaderProps): React.ReactElement;
export interface TabsProps { items: string[]; value?: string; label?: string; onChange?: (v: string) => void; className?: string; children?: React.ReactNode }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface SidebarProps { active?: string; counts?: Record<string, string | number>; household?: string; householdMeta?: string; user?: string; role?: string; className?: string; children?: React.ReactNode }
export declare function Sidebar(props: SidebarProps): React.ReactElement;
export interface TabBarProps { active?: 'today' | 'calendar' | 'meals' | 'lists' | 'more'; className?: string; children?: React.ReactNode }
export declare function TabBar(props: TabBarProps): React.ReactElement;
export interface AppShellProps { active?: string; counts?: Record<string, string | number>; narrow?: boolean; sidebar?: React.ReactNode; children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function AppShell(props: AppShellProps): React.ReactElement;
export interface BentoProps { stretch?: boolean; children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function Bento(props: BentoProps): React.ReactElement;
export interface SplitProps { main: React.ReactNode; rail: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function Split(props: SplitProps): React.ReactElement;
export interface CollectionProps { children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function Collection(props: CollectionProps): React.ReactElement;
export interface DetailHeaderProps { title: string; eyebrow?: React.ReactNode; lead?: React.ReactNode; chips?: React.ReactNode; actions?: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function DetailHeader(props: DetailHeaderProps): React.ReactElement;
export interface FormRowProps { label: string; help?: string; children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function FormRow(props: FormRowProps): React.ReactElement;
export interface PhoneScreenProps { active?: string; header?: React.ReactNode; height?: number; children: React.ReactNode; className?: string; children?: React.ReactNode }
export declare function PhoneScreen(props: PhoneScreenProps): React.ReactElement;
export interface MiniMonthProps { today?: number; startOffset?: number; days?: number; label?: string; className?: string; children?: React.ReactNode }
export declare function MiniMonth(props: MiniMonthProps): React.ReactElement;
export interface EventBlockProps { time: string; title: string; who?: string; color?: string; kind?: 'event' | 'bill'; className?: string; children?: React.ReactNode }
export declare function EventBlock(props: EventBlockProps): React.ReactElement;
export declare const icons: string[];
declare global { interface Window { HomeOS: { Logo: typeof Logo; Icon: typeof Icon; Button: typeof Button; IconButton: typeof IconButton; Chip: typeof Chip; Avatar: typeof Avatar; Card: typeof Card; RowList: typeof RowList; Row: typeof Row; EventRow: typeof EventRow; BillRow: typeof BillRow; TodoRow: typeof TodoRow; CheckItem: typeof CheckItem; DateBlock: typeof DateBlock; Stat: typeof Stat; StatGroup: typeof StatGroup; Kicker: typeof Kicker; NowLine: typeof NowLine; Progress: typeof Progress; Field: typeof Field; Input: typeof Input; InputRow: typeof InputRow; Segmented: typeof Segmented; Switch: typeof Switch; Banner: typeof Banner; Toast: typeof Toast; EmptyState: typeof EmptyState; PageHeader: typeof PageHeader; Tabs: typeof Tabs; Sidebar: typeof Sidebar; TabBar: typeof TabBar; AppShell: typeof AppShell; Bento: typeof Bento; Split: typeof Split; Collection: typeof Collection; DetailHeader: typeof DetailHeader; FormRow: typeof FormRow; PhoneScreen: typeof PhoneScreen; MiniMonth: typeof MiniMonth; EventBlock: typeof EventBlock; icons: string[] } } }
