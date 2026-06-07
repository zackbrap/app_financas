import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'

interface SummaryCardsProps {
  totalIncome: number
  totalExpense: number
  balance: number
}

export function SummaryCards({ totalIncome, totalExpense, balance }: SummaryCardsProps) {
  const cards = [
    {
      label: 'Receitas',
      value: totalIncome,
      icon: TrendingUp,
      colorClass: 'text-emerald-600',
      bgClass: 'bg-emerald-50',
      valueClass: 'text-emerald-700',
    },
    {
      label: 'Despesas',
      value: totalExpense,
      icon: TrendingDown,
      colorClass: 'text-red-600',
      bgClass: 'bg-red-50',
      valueClass: 'text-red-700',
    },
    {
      label: 'Saldo',
      value: balance,
      icon: Wallet,
      colorClass: balance >= 0 ? 'text-blue-600' : 'text-red-600',
      bgClass: balance >= 0 ? 'bg-blue-50' : 'bg-red-50',
      valueClass: balance >= 0 ? 'text-blue-700' : 'text-red-700',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map(({ label, value, icon: Icon, colorClass, bgClass, valueClass }) => (
        <Card key={label}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{label}</p>
                <p className={`mt-1 text-2xl font-bold ${valueClass}`}>
                  {formatCurrency(value)}
                </p>
              </div>
              <div className={`rounded-full p-3 ${bgClass}`}>
                <Icon className={`h-6 w-6 ${colorClass}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
