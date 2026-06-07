'use client'

import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { CATEGORIES } from '@/types'
import { getMonthName } from '@/lib/utils'

interface Filters {
  search: string
  month: string
  year: string
  category: string
  type: string
}

interface TransactionFiltersProps {
  filters: Filters
  onFilterChange: (key: keyof Filters, value: string) => void
  onClearFilters: () => void
}

const currentYear = new Date().getFullYear()
const years = Array.from({ length: 5 }, (_, i) => currentYear - i)
const months = Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: getMonthName(i + 1) }))

export function TransactionFilters({ filters, onFilterChange, onClearFilters }: TransactionFiltersProps) {
  const hasActiveFilters = Object.values(filters).some(Boolean)

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <div className="relative flex-1 min-w-48">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          placeholder="Buscar por descrição..."
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          className="pl-9"
        />
      </div>

      <Select
        value={filters.month}
        onChange={(e) => onFilterChange('month', e.target.value)}
        className="w-full sm:w-40"
      >
        <option value="">Todos os meses</option>
        {months.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </Select>

      <Select
        value={filters.year}
        onChange={(e) => onFilterChange('year', e.target.value)}
        className="w-full sm:w-28"
      >
        <option value="">Todos os anos</option>
        {years.map((y) => (
          <option key={y} value={String(y)}>
            {y}
          </option>
        ))}
      </Select>

      <Select
        value={filters.type}
        onChange={(e) => onFilterChange('type', e.target.value)}
        className="w-full sm:w-36"
      >
        <option value="">Todos os tipos</option>
        <option value="income">Receitas</option>
        <option value="expense">Despesas</option>
      </Select>

      <Select
        value={filters.category}
        onChange={(e) => onFilterChange('category', e.target.value)}
        className="w-full sm:w-44"
      >
        <option value="">Todas as categorias</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </Select>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={onClearFilters} className="gap-1">
          <X className="h-4 w-4" />
          Limpar
        </Button>
      )}
    </div>
  )
}
