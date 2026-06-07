'use client'

import { useState, useEffect, useCallback } from 'react'
import { Plus, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { TransactionList } from '@/components/transactions/transaction-list'
import { TransactionForm } from '@/components/transactions/transaction-form'
import { TransactionFilters } from '@/components/transactions/transaction-filters'
import { createClient } from '@/lib/supabase/client'
import { formatCurrency, exportToCSV, formatDate, getCurrentMonthYear } from '@/lib/utils'
import type { Transaction } from '@/types'

interface Filters {
  search: string
  month: string
  year: string
  category: string
  type: string
}

function getDefaultFilters(): Filters {
  const { month, year } = getCurrentMonthYear()
  return { search: '', month: String(month), year: String(year), category: '', type: '' }
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [filters, setFilters] = useState<Filters>(getDefaultFilters)

  const fetchTransactions = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    let query = supabase
      .from('transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false })

    if (filters.month && filters.year) {
      const paddedMonth = filters.month.padStart(2, '0')
      const daysInMonth = new Date(Number(filters.year), Number(filters.month), 0).getDate()
      query = query
        .gte('date', `${filters.year}-${paddedMonth}-01`)
        .lte('date', `${filters.year}-${paddedMonth}-${daysInMonth}`)
    }

    if (filters.type) query = query.eq('type', filters.type)
    if (filters.category) query = query.eq('category', filters.category)

    const { data } = await query
    setTransactions(data ?? [])
    setLoading(false)
  }, [filters.month, filters.year, filters.type, filters.category])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  const filtered = filters.search
    ? transactions.filter((t) =>
        t.description.toLowerCase().includes(filters.search.toLowerCase())
      )
    : transactions

  const totalIncome = filtered.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
  const totalExpense = filtered.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)

  function handleFilterChange(key: keyof Filters, value: string) {
    setFilters((f) => ({ ...f, [key]: value }))
  }

  function handleClearFilters() {
    setFilters(getDefaultFilters())
  }

  function handleEdit(transaction: Transaction) {
    setEditingTransaction(transaction)
    setFormOpen(true)
  }

  function handleNewTransaction() {
    setEditingTransaction(null)
    setFormOpen(true)
  }

  function handleExportCSV() {
    const rows = filtered.map((t) => ({
      Data: formatDate(t.date),
      Descrição: t.description,
      Categoria: t.category,
      Tipo: t.type === 'income' ? 'Receita' : 'Despesa',
      Valor: t.amount,
    }))
    exportToCSV(rows, 'transacoes')
  }

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transações</h1>
          <p className="mt-1 text-sm text-gray-500">
            {filtered.length} transação{filtered.length !== 1 ? 'ões' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleExportCSV} className="gap-2">
            <Download className="h-4 w-4" />
            Exportar CSV
          </Button>
          <Button size="sm" onClick={handleNewTransaction} className="gap-2">
            <Plus className="h-4 w-4" />
            Nova transação
          </Button>
        </div>
      </div>

      <TransactionFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
          <p className="text-xs font-medium text-emerald-600 uppercase tracking-wide">Receitas</p>
          <p className="mt-1 text-lg font-bold text-emerald-700">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="rounded-xl border border-red-100 bg-red-50 p-4">
          <p className="text-xs font-medium text-red-600 uppercase tracking-wide">Despesas</p>
          <p className="mt-1 text-lg font-bold text-red-700">{formatCurrency(totalExpense)}</p>
        </div>
        <div className={`rounded-xl border p-4 col-span-2 sm:col-span-1 ${
          totalIncome - totalExpense >= 0
            ? 'border-blue-100 bg-blue-50'
            : 'border-red-100 bg-red-50'
        }`}>
          <p className={`text-xs font-medium uppercase tracking-wide ${
            totalIncome - totalExpense >= 0 ? 'text-blue-600' : 'text-red-600'
          }`}>Saldo</p>
          <p className={`mt-1 text-lg font-bold ${
            totalIncome - totalExpense >= 0 ? 'text-blue-700' : 'text-red-700'
          }`}>{formatCurrency(totalIncome - totalExpense)}</p>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
            </div>
          ) : (
            <TransactionList
              transactions={filtered}
              onEdit={handleEdit}
              onDeleted={fetchTransactions}
            />
          )}
        </CardContent>
      </Card>

      <TransactionForm
        open={formOpen}
        onOpenChange={setFormOpen}
        transaction={editingTransaction}
        onSuccess={fetchTransactions}
      />
    </div>
  )
}
