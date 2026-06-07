import Link from 'next/link'
import { TrendingUp, PieChart, Shield, Smartphone } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">FinançasApp</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Entrar
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Criar conta
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 inline-block" />
            Controle financeiro simplificado
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Suas finanças,
            <span className="block text-blue-600">sob controle</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
            Registre receitas e despesas, visualize gráficos intuitivos e exporte seus dados.
            Tudo em um só lugar, simples e seguro.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/register"
              className="w-full sm:w-auto rounded-xl bg-blue-600 px-8 py-3 text-base font-semibold text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Começar gratuitamente
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto rounded-xl border border-gray-300 bg-white px-8 py-3 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Já tenho conta
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: TrendingUp,
                title: 'Dashboard completo',
                description: 'Veja receitas, despesas e saldo em cards visuais e claros.',
                color: 'text-blue-600',
                bg: 'bg-blue-50',
              },
              {
                icon: PieChart,
                title: 'Gráficos por categoria',
                description: 'Entenda onde seu dinheiro vai com gráficos de pizza interativos.',
                color: 'text-emerald-600',
                bg: 'bg-emerald-50',
              },
              {
                icon: Shield,
                title: 'Dados seguros',
                description: 'Autenticação segura e dados isolados por usuário com Supabase.',
                color: 'text-purple-600',
                bg: 'bg-purple-50',
              },
              {
                icon: Smartphone,
                title: '100% responsivo',
                description: 'Use no celular, tablet ou computador com a mesma experiência.',
                color: 'text-orange-600',
                bg: 'bg-orange-50',
              },
            ].map(({ icon: Icon, title, description, color, bg }) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`mb-4 inline-flex rounded-xl p-3 ${bg}`}>
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-gray-400">
          © 2024 FinançasApp · Feito com Next.js e Supabase
        </div>
      </footer>
    </div>
  )
}
