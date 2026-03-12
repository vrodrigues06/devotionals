# AGENTS.md

## Contexto do projeto

Este repositorio segue o plano definido em [docs/plano-monorepo-mvp.md](./docs/plano-monorepo-mvp.md).

Objetivo atual:

- construir um app devocional cristao em formato monorepo
- priorizar o MVP mobile com React Native + Expo
- manter a arquitetura enxuta, publicavel e facil de evoluir

## Estrutura esperada do monorepo

```text
devotional/
  apps/
    mobile/
    web/
  packages/
    core/
    content/
    config/
  docs/
```

## Responsabilidades por workspace

### `apps/mobile`

- interface do app
- integracao com os pacotes compartilhados
- fluxo da HomeScreen e estados de exibicao

### `apps/web`

- interface web do app
- espelhamento funcional e visual do fluxo principal de `apps/mobile`
- adaptacao responsiva sem divergir do comportamento esperado entre plataformas

### `packages/core`

- tipos
- regras de negocio
- logica do devocional diario
- contratos de persistencia

### `packages/content`

- conteudo dos devocionais
- loaders e estruturas de conteudo local

### `packages/config`

- configuracoes compartilhadas de TypeScript
- lint
- formatacao

## Regras obrigatorias de engenharia

### Tipagem

- TypeScript sempre em modo estrito
- `any` e proibido
- `unknown` deve ser preferido quando o tipo ainda precisar de validacao
- evitar `as` desnecessario; fazer narrowing correto primeiro
- nao usar `@ts-ignore`
- `@ts-expect-error` so e permitido com justificativa curta no mesmo bloco
- toda funcao publica deve ter contrato claro de entrada e saida

### Qualidade de codigo

- manter funcoes pequenas e com responsabilidade unica
- evitar logica de dominio dentro da camada de UI
- regras de negocio devem ficar em `packages/core`
- conteudo estatico nao deve ser duplicado dentro do app
- preferir composicao a componentes gigantes
- mudancas devem preservar funcionamento offline do MVP
- toda mudanca em `apps/mobile` deve avaliar e aplicar o ajuste correspondente em `apps/web` quando o fluxo, a UI ou o comportamento tambem existir na web
- toda mudanca em `apps/web` deve avaliar e aplicar o ajuste correspondente em `apps/mobile` quando o fluxo, a UI ou o comportamento tambem existir no mobile
- nunca considerar uma alteracao de interface pronta em apenas uma plataforma se a outra possuir a mesma superficie funcional

### Validacao obrigatoria apos mudancas em codigo

Sempre que qualquer arquivo de codigo for alterado, executar:

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`

Se o monorepo estiver grande no futuro, pode rodar a validacao por escopo durante a implementacao, mas antes de concluir o trabalho a validacao final deve passar no escopo necessario para garantir integridade do repositorio.

### Testes

- criar testes automatizados para regras de negocio novas
- criar teste de regressao para todo bug corrigido
- criar testes para fluxos criticos quando a UI mudar comportamento
- nao remover teste para fazer a suite passar
- se algum teste nao puder ser criado, isso deve ser informado explicitamente

### Lint, build e typecheck

- nenhuma mudanca deve ser considerada pronta sem lint
- nenhuma mudanca deve ser considerada pronta sem typecheck
- nenhuma mudanca deve ser considerada pronta sem build
- correcoes de lint nao devem mascarar erros de arquitetura ou tipagem

## Padroes arquiteturais

- comecar simples; nao antecipar backend no MVP
- a UI consome servicos e tipos do dominio, nao reimplementa regra
- persistencia local deve ser encapsulada por contratos claros
- o conteudo do devocional deve ser facilmente trocavel no futuro
- o monorepo deve continuar pequeno ate existir necessidade real de expandir

## Regras para evolucao do MVP

- nao adicionar funcionalidades fora do escopo sem necessidade explicita
- nao introduzir login, backend ou sincronizacao em nuvem no MVP
- nao adicionar bibliotecas pesadas sem justificativa tecnica
- toda nova dependencia deve resolver um problema real e imediato

## Checklist de entrega

Antes de finalizar qualquer trabalho em codigo, confirmar:

- a tipagem esta correta e sem `any`
- os testes necessarios foram criados ou ajustados
- `lint` passou
- `typecheck` passou
- `test` passou
- `build` passou
- a mudanca respeita a arquitetura do monorepo

## Progress tracking

- todo checklist de implementacao mantido no repositorio deve usar markdown checkbox
- todo item concluido deve ser marcado explicitamente como `feito` no proprio checklist com `- [x]`
- item ainda nao concluido deve permanecer como `- [ ]`
- ao executar trabalho ligado ao plano, atualizar o checklist correspondente no mesmo fluxo da tarefa
- para a fase 4, manter o acompanhamento em `docs/checklist-fase-4.md`

## Regra de comunicacao

Ao concluir uma tarefa, registrar de forma objetiva:

- o que foi alterado
- quais validacoes foram executadas
- o que nao pode ser validado, se houver
