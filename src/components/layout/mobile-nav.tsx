'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, ArrowLeftRight, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function MobileNav() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white px-2 pb-safe">
      <div className="flex items-center justify-around">
        <Link
          href="/dashboard"
          className={`flex flex-col items-center gap-1 px-4 py-3 text-xs font-medium transition-colors ${
            pathname === '/dashboard' ? 'text-blue-600' : 'text-gray-500'
          }`}
        >
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </Link>
        <Link
          href="/transactions"
          className={`flex flex-col items-center gap-1 px-4 py-3 text-xs font-medium transition-colors ${
            pathname.startsWith('/transactions') ? 'text-blue-600' : 'text-gray-500'
          }`}
        >
          <ArrowLeftRight className="h-5 w-5" />
          Transações
        </Link>
        <button
          onClick={handleSignOut}
          className="flex flex-col items-center gap-1 px-4 py-3 text-xs font-medium text-gray-500 cursor-pointer"
        >
          <LogOut className="h-5 w-5" />
          Sair
        </button>
      </div>
    </nav>
  )
}
