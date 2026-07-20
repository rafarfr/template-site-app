# CLAUDE.md — Template Site App (Next.js + Supabase)

Convenções para projetos que exigem login, pagamento, dashboard ou dados dinâmicos. Este arquivo fica na raiz do repositório de cada projeto de cliente clonado a partir daqui.

## Quando usar este template

Sites com pelo menos uma funcionalidade de back-end: login de usuário, pagamento, loja, agendamento com banco de dados, ou blog que o cliente atualiza sozinho. Ver Fase 2 da skill `sites-clientes` para o critério de decisão do tier.

## Stack

- Next.js (App Router)
- Tailwind CSS
- Supabase (banco de dados + autenticação)
- Deploy: Vercel

## Estrutura de pastas

```
app/               — rotas (App Router)
components/        — componentes reutilizáveis
lib/supabase/      — client Supabase, queries
styles/            — tokens de design
briefing.md        — briefing preenchido deste cliente
```

## Convenções

- Server Components por padrão; Client Components (`"use client"`) só quando precisar de interatividade/estado no navegador.
- Autenticação via Supabase Auth — não implemente autenticação própria.
- Variáveis de ambiente: só use `NEXT_PUBLIC_*` para o que é seguro expor no client (nunca chaves privadas do Supabase).
- Componentes em PascalCase, demais arquivos em kebab-case.
- Conteúdo real desde o início — nunca lorem ipsum. Use o que veio no `briefing.md`.
- Tokens de design centralizados em `styles/` — não hardcode valores soltos nos componentes.

## Antes de considerar pronto

Rode o checklist da Fase 5 da skill `sites-clientes` antes de enviar para revisão do cliente.
