'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center px-4">
      <h2 className="text-xl font-semibold text-gray-900">Algo deu errado</h2>
      <p className="text-sm text-gray-500">Ocorreu um erro inesperado. Tente novamente.</p>
      <Button onClick={reset}>Tentar novamente</Button>
    </div>
  )
}
