# Release Web

Este documento concentra como rodar, validar e publicar `apps/web`.

## Stack adotada

- Expo Web
- React Native Web
- TypeScript strict
- Vitest

## Como rodar localmente

Instalar dependencias do monorepo:

```bash
pnpm install
```

Subir a app web em modo de desenvolvimento:

```bash
pnpm --filter @devotional/web start
```

## Validacoes obrigatorias

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Build web de producao

Gerar build estatico:

```bash
pnpm --filter @devotional/web build
```

Saida esperada:

- `apps/web/dist/index.html`
- `apps/web/dist/_expo/static/js/web/...`

## Estrategia de deploy recomendada

Deploy estatico do conteudo de `apps/web/dist` em uma plataforma de hosting simples.

Opcoes adequadas:

- Vercel com output estatico
- Netlify
- Cloudflare Pages

## Passo a passo de publicacao

1. rodar `pnpm install`
2. rodar `pnpm lint`
3. rodar `pnpm typecheck`
4. rodar `pnpm test`
5. rodar `pnpm build`
6. publicar a pasta `apps/web/dist`
7. validar a Home publicada no navegador
8. validar o fluxo de persistencia no navegador publicado

## O que validar depois do deploy

- a Home carrega sem erro
- o devocional do dia aparece
- `Iniciar devocional` funciona
- `Concluir devocional` funciona
- refresh da pagina restaura o status salvo
- o layout permanece legivel em desktop e mobile browser
