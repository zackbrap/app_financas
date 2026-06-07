declare module 'lucide-react' {
  import * as React from 'react'

  export interface LucideProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string
    absoluteStrokeWidth?: boolean
  }

  export type LucideIcon = React.FC<LucideProps>

  export const TrendingUp: LucideIcon
  export const TrendingDown: LucideIcon
  export const Wallet: LucideIcon
  export const LayoutDashboard: LucideIcon
  export const ArrowLeftRight: LucideIcon
  export const LogOut: LucideIcon
  export const Search: LucideIcon
  export const X: LucideIcon
  export const Plus: LucideIcon
  export const Download: LucideIcon
  export const Pencil: LucideIcon
  export const Trash2: LucideIcon
  export const ArrowUpRight: LucideIcon
  export const ArrowDownRight: LucideIcon
  export const Mail: LucideIcon
  export const Lock: LucideIcon
  export const Eye: LucideIcon
  export const EyeOff: LucideIcon
  export const CheckCircle: LucideIcon
  export const PieChart: LucideIcon
  export const Shield: LucideIcon
  export const Smartphone: LucideIcon
}
