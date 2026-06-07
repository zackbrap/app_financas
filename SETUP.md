# FinançasApp — Setup Guide

## 1. Configurar Supabase

1. Acesse [supabase.com](https://supabase.com) e crie um novo projeto
2. Vá em **SQL Editor** e execute o conteúdo de `supabase/schema.sql`
3. Vá em **Settings → API** e copie:
   - `Project URL`
   - `anon/public key`

## 2. Configurar variáveis de ambiente

Crie o arquivo `.env.local` na raiz do projeto:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

## 3. Rodar localmente

```bash
npm run dev
```

Acesse: http://localhost:3000

## 4. Deploy na Vercel

1. Faça push para o GitHub
2. Conecte o repositório na Vercel
3. Adicione as variáveis de ambiente no painel da Vercel
4. Deploy automático!

## Estrutura do banco de dados (Supabase)

### Tabela: `transactions`
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Chave primária |
| user_id | UUID | FK para auth.users |
| description | TEXT | Descrição da transação |
| amount | DECIMAL(10,2) | Valor |
| date | DATE | Data da transação |
| type | TEXT | `income` ou `expense` |
| category | TEXT | Categoria |
| created_at | TIMESTAMPTZ | Data de criação |
| updated_at | TIMESTAMPTZ | Data de atualização |

Row Level Security (RLS) está habilitado — cada usuário só acessa suas próprias transações.
