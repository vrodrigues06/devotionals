# Checklist da Implementacao Web

Use este checklist para acompanhar a criacao da versao web em `apps/web`.

Regra de acompanhamento:

- item concluido deve ser marcado como `feito` com `- [x]`
- item pendente deve permanecer como `- [ ]`

## Fase W1: fundacao do app web

- [x] Criar `apps/web`
- [x] Inicializar framework web
- [x] Configurar `package.json` do workspace
- [x] Configurar TypeScript compartilhado
- [x] Configurar ESLint compartilhado
- [x] Validar imports de `@devotional/core`
- [x] Validar imports de `@devotional/content`

## Fase W2: persistencia e dominio na web

- [x] Criar adaptador de `localStorage`
- [x] Integrar `createHistoryStorage` na web
- [x] Criar hook `useDailyDevotionalWeb`
- [x] Tratar estado de carregamento
- [x] Tratar estado de erro
- [x] Restaurar historico salvo em refresh

## Fase W3: interface do MVP web

- [x] Criar layout base da Home
- [x] Criar componente de card do devocional
- [x] Criar componente de reflexao
- [x] Criar componente de status
- [x] Criar botao `Iniciar devocional`
- [x] Criar botao `Concluir devocional`
- [x] Tratar estados `not_started`, `in_progress` e `completed`
- [x] Tratar estado vazio

## Fase W3.1: refinamento visual editorial

- [x] Refazer a Home web com direcao editorial inspirada em pagina liturgica
- [x] Substituir o visual generico de cards por paginas, margens e selo do dia
- [x] Aplicar a paleta quente de leitura com hierarquia silenciosa e bordas suaves

## Fase W4: validacao da web

- [x] Criar testes da Home web
- [x] Criar testes de transicao de status
- [x] Criar testes de persistencia local
- [x] Validar responsividade basica
- [x] Executar `pnpm lint`
- [x] Executar `pnpm typecheck`
- [x] Executar `pnpm test`
- [x] Executar `pnpm build`

## Fase W5: readiness de deploy

- [x] Definir estrategia de deploy
- [x] Documentar como rodar localmente
- [x] Documentar como publicar
- [x] Validar build de producao
- [x] Registrar conclusao da implementacao web

## Conclusao

- [x] Implementacao web concluida localmente em 2026-03-11
