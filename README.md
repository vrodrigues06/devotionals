# Devotionals

App devocional diário em formato monorepo: o leitor abre o devocional do dia (versículo, referência e reflexão curta), inicia e conclui a leitura, e o app guarda o histórico por data.

O projeto foi planejado por especificação antes de ser codificado. O plano do MVP, os checklists de cada fase e os guias de publicação estão em [`docs/`](./docs).

## O que tem aqui

| Pasta | O que é |
|---|---|
| `apps/mobile` | App Android em React Native com Expo e TypeScript |
| `apps/web` | Versão web do app (Expo Web) |
| `apps/server` | Servidor Node/TypeScript que cataloga e publica os devocionais (Prisma e Firebase) |
| `packages/` | Código compartilhado entre os apps |
| `docs/` | Plano do MVP, checklists, revisão de conteúdo e guias de release |

## Tecnologias

TypeScript, React Native, Expo, Node.js, Prisma, Firebase, pnpm workspaces, ESLint e Vitest.

## Como rodar

Requisitos: Node.js e pnpm.

```bash
pnpm install
pnpm web          # versão web em http://localhost:19007
pnpm lint
pnpm typecheck
pnpm test
```

As variáveis de ambiente do servidor e do app ficam em arquivos `.env` locais e não são versionadas.

## Documentação

- [Plano do monorepo e do MVP](./docs/plano-monorepo-mvp.md)
- [Persistência dos devocionais](./docs/plano-persistencia-devocionais.md)
- [Plano de autorização](./docs/plano-autorizacao-better-auth.md)
- [Release Android](./docs/release-android.md) e [release web](./docs/release-web.md)
