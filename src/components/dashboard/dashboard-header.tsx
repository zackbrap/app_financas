import { getMonthName } from '@/lib/utils'

interface DashboardHeaderProps {
  month: number
  year: number
}

export function DashboardHeader({ month, year }: DashboardHeaderProps) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-1 text-sm text-gray-500">
        Resumo financeiro de {getMonthName(month)} {year}
      </p>
    </div>
  )
}
