# Plano de Implementacao Web

## Objetivo

Criar uma versao web do app devocional dentro de `apps/web`, reutilizando o maximo possivel de `packages/core` e `packages/content`, sem quebrar a simplicidade do monorepo.

## Resultado esperado

Ao final da implementacao web, o repositorio deve ter:

- um app web funcional em `apps/web`
- exibicao do devocional do dia no navegador
- persistencia local do status diario na web
- reutilizacao da regra de negocio existente em `packages/core`
- reutilizacao do conteudo existente em `packages/content`
- scripts de `lint`, `typecheck`, `test` e `build` para o novo app

## Premissas

- a web sera um novo app no monorepo, nao uma adaptacao improvisada do mobile
- a regra de negocio continua centralizada em `packages/core`
- o conteudo continua centralizado em `packages/content`
- a persistencia web deve usar um contrato claro, equivalente ao papel do AsyncStorage no mobile
- o MVP web tera escopo pequeno: uma Home com o mesmo fluxo essencial do mobile

## Escopo do MVP web

### Incluido

- Home page unica
- exibicao do devocional do dia
- exibicao de versiculo, referencia e reflexao
- status visual do dia
- botao `Iniciar devocional`
- botao `Concluir devocional`
- persistencia local por data no navegador
- restauracao do status ao reabrir a pagina
- funcionamento sem backend

### Fora de escopo

- login
- sincronizacao entre web e mobile
- painel admin
- historico visual completo
- notificacoes
- PWA completa
- SEO editorial avancado
- CMS

## Recomendacao de stack

### App web

- Next.js
- React
- TypeScript strict

### Persistencia

- `localStorage`

### Testes

- Vitest
- Testing Library

### Motivo da escolha

`Next.js` e a opcao mais pragmatica para um app web novo no monorepo porque:

- tem setup simples e conhecido
- funciona bem para uma Home unica
- permite crescer para SEO, paginas extras e admin no futuro
- nao obriga acoplamento com a estrutura do app mobile

## Estrutura proposta

```text
devotional/
  apps/
    mobile/
    web/
      app/
        page.tsx
        layout.tsx
      src/
        components/
        hooks/
        lib/
        theme/
      public/
      package.json
      tsconfig.json
  packages/
    core/
    content/
    config/
  docs/
    plano-implementacao-web.md
    checklist-web-mvp.md
```

## Responsabilidades por camada

### `apps/web`

- composicao da tela web
- componentes HTML/CSS da experiencia web
- integracao com dominio e conteudo
- persistencia web via adaptador local

### `packages/core`

- regra de selecao do devocional do dia
- regras de status
- tipos
- contratos de persistencia

### `packages/content`

- colecao de devocionais
- reader local

## Diferencas importantes entre mobile e web

### Persistencia

No mobile:

- `AsyncStorage`

Na web:

- `localStorage`

Isso significa que a web deve criar um adaptador proprio, mas respeitando a mesma ideia de contrato.

### Ambiente

Na web existe renderizacao no navegador. Entao:

- acesso a `localStorage` deve ocorrer apenas no cliente
- componentes que dependem de estado persistido devem ser client components

### Interface

A web nao deve copiar cegamente a UI mobile. Ela pode manter o mesmo fluxo, mas com:

- largura controlada
- tipografia pensada para navegador
- espacamento proprio da web
- feedback visual adequado para desktop e mobile browser

## Arquitetura funcional recomendada

### Pagina principal

Havera apenas uma pagina inicial:

- `/`

### Fluxo da pagina

1. usuario abre a Home web
2. a pagina identifica a data atual
3. busca o devocional do dia usando `packages/core`
4. le o historico salvo no navegador
5. exibe conteudo e status
6. usuario inicia o devocional
7. status vai para `in_progress`
8. usuario conclui
9. status vai para `completed`
10. recarga da pagina restaura o status salvo

## Contrato tecnico recomendado para persistencia web

Criar no app web um adaptador de storage com o mesmo formato conceitual do mobile:

```ts
type WebStorageAdapter = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};
```

Esse adaptador pode encapsular `localStorage` e ser usado junto com `createHistoryStorage` de `packages/core`.

## Componentes sugeridos para a web

- `DevotionalHero`
- `DevotionalCard`
- `ReflectionBlock`
- `StatusPill`
- `PrimaryActionButton`
- `FeedbackCallout`
- `DailyJourneyPanel`

## Hook sugerido

Criar um hook proprio para a web:

- `apps/web/src/hooks/useDailyDevotionalWeb.ts`

Responsabilidades:

- obter a data atual
- buscar o devocional do dia
- carregar historico do `localStorage`
- expor `status`, `isLoading`, `errorMessage`, `start` e `complete`

## Fases da implementacao web

### Fase W1: fundacao do app web

**Objetivo:** criar o novo workspace e integracao basica com o monorepo

**Entregaveis**

- `apps/web` criado
- framework web inicializado
- scripts de `lint`, `typecheck`, `test` e `build`
- integracao com `packages/core` e `packages/content`

**Tarefas**

- criar `apps/web`
- configurar `package.json`
- configurar TypeScript compartilhado
- configurar ESLint compartilhado
- validar imports entre workspaces

### Fase W2: persistencia e dominio na web

**Objetivo:** adaptar o fluxo do dominio para navegador

**Entregaveis**

- adaptador web para storage
- hook principal do devocional web
- carregamento de estado salvo

**Tarefas**

- criar adaptador baseado em `localStorage`
- integrar `createHistoryStorage`
- tratar leitura apenas no cliente
- tratar loading e falhas de storage

### Fase W3: interface do MVP web

**Objetivo:** entregar a Home web funcional

**Entregaveis**

- pagina `/`
- componentes visuais principais
- estados `not_started`, `in_progress` e `completed`
- estado vazio e estado de erro

**Tarefas**

- criar layout base
- criar card do devocional
- criar bloco de reflexao
- criar indicador visual de status
- criar botoes de acao
- ligar a UI ao hook principal

### Fase W4: validacao da web

**Objetivo:** garantir qualidade e comportamento esperado

**Entregaveis**

- testes automatizados principais
- build web funcional
- checklist de teste manual web

**Tarefas**

- testar renderizacao da Home
- testar transicao de estados
- testar restauracao do historico salvo
- validar comportamento em refresh
- validar responsividade basica

### Fase W5: readiness de deploy

**Objetivo:** deixar a web pronta para hospedagem

**Entregaveis**

- estrategia de deploy definida
- variaveis de ambiente mapeadas, se houver
- documentacao de execucao e publicacao

**Tarefas**

- definir deploy em Vercel ou similar
- documentar comandos de ambiente
- validar build de producao

## Sequencia pratica recomendada

1. criar `apps/web`
2. configurar o workspace com TypeScript e ESLint
3. conectar `packages/core` e `packages/content`
4. criar adaptador de `localStorage`
5. implementar o hook `useDailyDevotionalWeb`
6. montar a Home page
7. criar testes
8. validar build
9. documentar deploy

## Criterios de aceite do MVP web

- a Home abre no navegador sem backend
- o devocional do dia e exibido corretamente
- o usuario consegue iniciar o devocional
- o usuario consegue concluir o devocional
- o status persiste em refresh da pagina
- o app funciona com conteudo local
- `lint` passou
- `typecheck` passou
- `test` passou
- `build` passou

## Riscos principais

### Risco 1: duplicar regra de negocio no app web

**Mitigacao:** toda regra continua em `packages/core`

### Risco 2: acoplamento indevido entre UI mobile e web

**Mitigacao:** compartilhar dominio e conteudo, nao forcar compartilhamento de componente visual agora

### Risco 3: bugs de renderizacao por uso direto de `localStorage`

**Mitigacao:** encapsular acesso a storage em adaptador cliente

### Risco 4: escopo web crescer demais

**Mitigacao:** limitar o MVP web a uma Home funcional com o mesmo fluxo essencial do mobile

## Definicao de pronto da implementacao web

A implementacao web estara pronta quando:

- existir `apps/web`
- a Home web estiver funcional
- o fluxo de iniciar e concluir funcionar
- a persistencia local no navegador estiver funcionando
- a suite de validacao passar
- houver documentacao suficiente para rodar e publicar
