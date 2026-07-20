# template-site-app

Base para sites com login, pagamento, dashboard ou dados dinâmicos (Tier App da metodologia de sites para clientes). Ver `CLAUDE.md` para convenções.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [Tailwind CSS](https://tailwindcss.com) 4 (via `@tailwindcss/postcss`)
- [Supabase](https://supabase.com) (`@supabase/ssr` para auth/dados)

## Uso

```bash
npm install
cp .env.example .env.local   # preencha com as chaves do Supabase do cliente
npm run dev
```

Ao iniciar um cliente novo a partir deste template: preencha o `briefing.md` (Fase 1 da skill `sites-clientes`) antes de alterar qualquer tela.
