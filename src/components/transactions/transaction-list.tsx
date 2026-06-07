'use client'

import { useState } from 'react'
import { Pencil, Trash2, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { createClient } from '@/lib/supabase/client'
import { formatCurrency, formatDate } from '@/lib/utils'
import { CATEGORY_COLORS, type Transaction } from '@/types'

interface TransactionListProps {
  transactions: Transaction[]
  onEdit: (transaction: Transaction) => void
  onDeleted: () => void
}

export function TransactionList({ transactions, onEdit, onDeleted }: TransactionListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function handleDelete(id: string) {
    if (!confirm('Tem certeza que deseja excluir esta transação?')) return
    setDeletingId(id)
    const supabase = createClient()
    await supabase.from('transactions').delete().eq('id', id)
    setDeletingId(null)
    onDeleted()
  }

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <ArrowUpRight className="mb-3 h-12 w-12 opacity-30" />
        <p className="text-base font-medium">Nenhuma transação encontrada</p>
        <p className="mt-1 text-sm">Adicione sua primeira transação!</p>
      </div>
    )
  }

  return (
    <div className="divide-y divide-gray-100">
      {transactions.map((t) => (
        <div
          key={t.id}
          className="flex items-center justify-between gap-3 py-3.5 px-1 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                t.type === 'income' ? 'bg-emerald-100' : 'bg-red-100'
              }`}
            >
              {t.type === 'income' ? (
                <ArrowUpRight className="h-5 w-5 text-emerald-600" />
              ) : (
                <ArrowDownRight className="h-5 w-5 text-red-600" />
              )}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-900">{t.description}</p>
              <div className="mt-0.5 flex items-center gap-2">
                <span className="text-xs text-gray-400">{formatDate(t.date)}</span>
                <span
                  className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium text-white"
                  style={{ backgroundColor: CATEGORY_COLORS[t.category] ?? '#6b7280' }}
                >
                  {t.category}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`text-sm font-bold ${
                t.type === 'income' ? 'text-emerald-600' : 'text-red-600'
              }`}
            >
              {t.type === 'income' ? '+' : '-'} {formatCurrency(t.amount)}
            </span>

            <div className="flex gap-1 ml-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(t)}
                className="h-8 w-8 text-gray-400 hover:text-blue-600"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(t.id)}
                loading={deletingId === t.id}
                className="h-8 w-8 text-gray-400 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
