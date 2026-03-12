# Plano de Persistencia de Devocionais

## Objetivo

Planejar a persistencia dos **devocionais como conteudo editorial**, com:

- `Prisma + Postgres` como base do fluxo web
- `Firebase` como base consumida no mobile

Este plano trata do **conteudo dos devocionais**.

Ele **nao** trata, nesta fase, de:

- progresso diario do usuario
- historico pessoal de leitura
- favoritos
- auth
- autorizacao por perfil

Esses temas devem continuar separados para nao misturar conteudo editorial com dado de usuario.

## Resultado esperado

Ao final desta frente, o repositorio deve ter:

- backend de conteudo no monorepo
- schema versionado com `Prisma`
- devocionais persistidos no `Postgres`
- publicacao controlada para o `Firebase`
- leitura web baseada no backend
- leitura mobile baseada no `Firebase`
- estrategia de cache/offline no mobile
- validacoes para garantir que o mesmo conteudo publicado seja exibido nas duas plataformas

## Contexto atual

Hoje o projeto funciona assim:

- `packages/content` guarda os devocionais em arquivo TypeScript
- `apps/web` le conteudo local
- `apps/mobile` le conteudo local
- `packages/core` aplica a regra de selecao do devocional do dia

Consequencias do estado atual:

- nao existe persistencia editorial real
- nao existe CRUD de devocionais
- nao existe workflow de rascunho/publicacao
- nao existe sincronizacao entre bancos
- o app depende de deploy para mudar conteudo

## Problema a resolver

O requisito informado cria duas tecnologias de persistencia para o mesmo dominio:

- web com `Prisma + Postgres`
- mobile com `Firebase`

Se isso for implementado como duas escritas independentes, os riscos sao altos:

- um devocional existir no `Postgres` e nao existir no `Firebase`
- uma atualizacao ser aplicada na web e nao chegar ao mobile
- um item aparecer publicado em uma plataforma e nao na outra
- a regra do devocional do dia divergir entre web e mobile
- erros operacionais ficarem invisiveis sem uma trilha de sincronizacao

## Decisao arquitetural principal

Usar **uma unica fonte de verdade** para autoria e persistencia editorial:

- `Postgres` sera a base canonica

Usar o `Firebase` como **projecao de leitura para o mobile**:

- o mobile le do `Firebase`
- o mobile nao escreve devocionais diretamente nesta fase
- o `Firebase` recebe apenas conteudo publicado a partir do backend

Em outras palavras:

```text
autoria -> Postgres
publicacao -> Firebase
consumo web -> Postgres via backend
consumo mobile -> Firebase
```

## Motivo da decisao

Essa separacao reduz complexidade e preserva corretude.

Se `Postgres` e `Firebase` virarem fontes de escrita paralelas para o mesmo conteudo, sera necessario resolver:

- conflitos de concorrencia
- reconciliacao bidirecional
- precedencia de atualizacao
- sobrescrita de dados
- auditoria de sincronizacao

Para esta fase, isso e custo sem beneficio proporcional.

## Principios obrigatorios

- o conteudo editorial tem uma unica fonte canonica
- o mobile nao publica nem altera devocionais nesta fase
- o backend e o unico ponto autorizado a publicar no `Firebase`
- identificadores devem ser estaveis entre `Postgres` e `Firebase`
- timestamps de criacao/publicacao devem ser gerados no servidor
- sincronizacao deve ser idempotente
- estado de publicacao deve ser explicito
- o app mobile deve manter comportamento offline previsivel
- `packages/core` continua dono da regra de selecao do devocional do dia

## Escopo da fase

### Incluido

- modelagem persistente de devocionais
- CRUD editorial no backend
- leitura web por backend
- pipeline de publicacao para `Firebase`
- leitura mobile do conteudo publicado
- cache mobile para resiliencia
- seed dos devocionais atuais
- logs e estados de sincronizacao

### Fora de escopo

- edicao colaborativa em tempo real
- workflow editorial com aprovacao multipla
- multi-tenant
- reversao automatica de release
- escrita bidirecional entre `Firebase` e `Postgres`
- progresso do usuario sincronizado
- painel admin completo com auth e permissoes finas

## Definicao de "salvar corretamente"

Neste plano, um devocional esta salvo corretamente quando:

1. o registro canonico foi persistido com sucesso no `Postgres`
2. o contrato do devocional e valido
3. o estado editorial do registro e conhecido
4. se houver publicacao para mobile, a projecao no `Firebase` foi criada ou atualizada sem divergencia
5. a leitura publica web e a leitura mobile passam a apontar para a mesma versao publicada
6. em caso de falha, o sistema deixa rastros claros de erro e de reprocessamento

## Separacao de preocupacoes

Este plano precisa separar tres camadas que hoje estao acopladas pelo conteudo local:

### 1. Modelo editorial persistido

Representa o registro completo salvo no `Postgres`, incluindo metadados de publicacao e sincronizacao.

### 2. Modelo de leitura publica

Representa o que a web e o mobile realmente consomem.

### 3. Projecao mobile

Representa o documento serializado para o `Firebase`.

Se esses modelos forem confundidos, a implementacao tende a vazar detalhes do banco e da operacao para dentro da UI.

## Arquitetura proposta

```text
apps/web
  -> chama apps/server
    -> camada de aplicacao de devocionais
      -> repositorio Prisma
        -> Postgres
      -> publicador mobile
        -> outbox de publicacao
          -> Firebase

apps/mobile
  -> le Firebase
  -> grava cache local do ultimo payload valido

packages/core
  -> tipos de dominio
  -> regra do devocional do dia
  -> validacoes puras

packages/content
  -> seed inicial
  -> fixture de teste
  -> fallback temporario durante migracao
```

## Workspaces e responsabilidades

### `apps/server`

Novo backend responsavel por:

- CRUD de devocionais
- validacao de entrada
- serializacao de saida
- persistencia no `Postgres`
- publicacao no `Firebase`
- logs de sincronizacao
- endpoints de leitura para web

### `apps/web`

- interface de consulta dos devocionais persistidos
- fluxo futuro de criacao/edicao, se essa superficie existir
- renderizacao apenas de registros publicamente disponiveis

### `apps/mobile`

- leitura da projecao publicada no `Firebase`
- cache local para resiliencia offline
- uso de `packages/core` para determinar o devocional do dia quando estiver no modo rotativo

### `packages/core`

- tipos e contratos de dominio
- regra de selecao do devocional
- validacoes puras que nao dependem de Prisma nem Firebase

### `packages/content`

Depois da migracao, deve cumprir apenas estes papeis:

- seed inicial
- fixture de teste
- fallback controlado durante o cutover

Ele nao deve continuar como fonte principal de producao.

## Escolha do Firebase

A recomendacao deste plano e usar **Cloud Firestore** no lado mobile.

Motivos:

- modelo documental combina com devocionais publicados
- leitura por colecao e documento e simples
- boa adequacao para payloads pequenos e publicados
- integra melhor com estrategia de projecao do que uma escrita relacional improvisada no mobile

Se houver alguma restricao forte de plataforma, o time pode revisar essa decisao, mas a escolha padrao do plano sera `Firestore`.

## Modelo de dados

## Tipo de dominio atual

Hoje o tipo principal e pequeno:

```ts
type Devotional = {
  id: string;
  date?: string;
  verse: string;
  reference: string;
  reflection: string;
}
```

Isso e suficiente para conteudo local, mas insuficiente para persistencia editorial.

## Modelo editorial recomendado

```ts
type DevotionalRecord = {
  id: string;
  publicId: string;
  slug: string;
  title: string;
  verse: string;
  reference: string;
  reflection: string;
  selectionMode: "rotation" | "date";
  rotationIndex?: number;
  date?: string;
  publicationStatus: "draft" | "publishing" | "published" | "archived" | "sync_failed";
  version: number;
  checksum: string;
  publishedAt?: string;
  lastSyncedAt?: string;
  lastSyncError?: string;
  createdAt: string;
  updatedAt: string;
}
```

## Por que esse modelo e melhor

- `publicId` fica estavel entre `Postgres` e `Firebase`
- `slug` serve para referencia editorial e URLs futuras
- `title` evita tratar o devocional como texto anonimo
- `selectionMode` permite conviver com modelo rotativo e modelo por data
- `rotationIndex` preserva a logica atual de rotacao
- `publicationStatus` torna o lifecycle observavel
- `version` facilita detectar payload desatualizado
- `checksum` ajuda a validar divergencia entre bases
- `lastSyncedAt` e `lastSyncError` ajudam operacao e suporte

## Invariantes de dominio

Estas regras devem ser verdadeiras para o sistema ser confiavel:

- `publicId` e unico e imutavel
- `slug` e unico
- um item em `selectionMode = "rotation"` precisa de `rotationIndex`
- um item em `selectionMode = "date"` precisa de `date`
- nao pode existir dois devocionais `published` com o mesmo `rotationIndex`
- nao pode existir dois devocionais `published` com a mesma `date`
- apenas itens `published` podem existir no `Firebase`
- o documento no `Firebase` deve carregar a mesma `version` do registro canonico

## Schema relacional recomendado

### Tabela `devotionals`

Campos recomendados:

- `id`
- `public_id`
- `slug`
- `title`
- `verse`
- `reference`
- `reflection`
- `selection_mode`
- `rotation_index`
- `date`
- `publication_status`
- `version`
- `checksum`
- `published_at`
- `last_synced_at`
- `last_sync_error`
- `created_at`
- `updated_at`

Indices recomendados:

- unico em `public_id`
- unico em `slug`
- unico parcial em `rotation_index` para `publication_status = published`
- unico parcial em `date` para `publication_status = published`
- indice em `publication_status`
- indice em `updated_at`

## Tabela de outbox recomendada

Para sincronizar com `Firebase` de forma confiavel, o plano recomenda uma tabela de outbox.

### Tabela `devotional_publication_jobs`

Campos recomendados:

- `id`
- `devotional_id`
- `public_id`
- `target`
- `payload_json`
- `status`
- `retry_count`
- `next_retry_at`
- `last_error`
- `created_at`
- `updated_at`
- `processed_at`

Status sugeridos:

- `pending`
- `processing`
- `processed`
- `failed`

## Por que usar outbox

Sem outbox, o sistema faria escrita dupla:

1. salva no `Postgres`
2. tenta salvar no `Firebase`

Esse modelo falha mal, porque nao existe transacao distribuida entre os dois bancos.

Com outbox:

- a intencao de publicar fica persistida no mesmo commit do `Postgres`
- o reprocessamento fica possivel
- a falha fica rastreavel
- a sincronizacao vira operacao idempotente

## Modelo no Firebase

Colecao sugerida:

- `devotionals`

ID do documento:

- usar `publicId`

Documento sugerido:

```ts
type MobileDevotionalDocument = {
  publicId: string;
  slug: string;
  title: string;
  verse: string;
  reference: string;
  reflection: string;
  selectionMode: "rotation" | "date";
  rotationIndex?: number;
  date?: string;
  version: number;
  checksum: string;
  publishedAt: string;
  updatedAt: string;
}
```

### Regras para a projecao mobile

- somente `published` vai para o `Firebase`
- `archived` deve remover ou invalidar o documento correspondente
- o documento deve ser montado sempre a partir do registro canonico
- `version` deve aumentar em toda mudanca material publicada

## Fluxos principais

## Fluxo A: criar rascunho

1. request chega ao backend
2. backend valida payload
3. backend monta `checksum`
4. backend grava no `Postgres` com `publicationStatus = draft`
5. nenhum evento vai para o `Firebase`

## Fluxo B: atualizar rascunho

1. backend carrega registro atual
2. valida transicao de estado
3. incrementa `version`
4. recalcula `checksum`
5. salva no `Postgres`
6. nao publica no `Firebase` enquanto for `draft`

## Fluxo C: publicar

1. backend valida que o registro pode ser publicado
2. grava no `Postgres` com `publicationStatus = publishing`
3. cria item na tabela de outbox no mesmo commit
4. worker ou job processa a publicacao
5. worker faz `upsert` no `Firebase`
6. se sucesso:
   - atualiza `publicationStatus = published`
   - atualiza `publishedAt`
   - atualiza `lastSyncedAt`
   - limpa `lastSyncError`
7. se falha:
   - atualiza `publicationStatus = sync_failed`
   - registra `lastSyncError`
   - agenda retry

## Fluxo D: arquivar

1. backend muda estado para `archived`
2. cria job de remocao ou invalidacao no `Firebase`
3. apos sucesso, o documento deixa de aparecer ao mobile

## Fluxo E: leitura web publica

1. web chama backend
2. backend consulta apenas registros `published`
3. backend serializa resposta publica
4. web renderiza sem depender de `packages/content`

## Fluxo F: leitura mobile

1. mobile consulta `Firebase`
2. recebe documentos `published`
3. decide o devocional do dia
4. persiste cache local da ultima carga valida
5. se o remoto falhar, usa cache ou fallback definido

## Regra de publicacao entre web e mobile

Para evitar divergencia entre plataformas, este plano adota a seguinte regra:

- um devocional so e considerado **publicado de verdade** quando a projecao mobile foi sincronizada com sucesso

Implicacao:

- web publica nao deve expor itens em `publishing` nem em `sync_failed`
- web publica e mobile devem ler apenas itens `published`

Isso evita que a web mostre um conteudo que ainda nao chegou ao mobile.

## Estrategia de leitura do devocional do dia

## Modo atual recomendado para a migracao

Preservar a logica rotativa existente.

Para isso:

- `packages/core` continua decidindo o devocional do dia
- web e mobile precisam receber a lista de devocionais publicados
- a ordenacao por `rotationIndex` deve ser deterministica

## Modo por data

O plano tambem suporta migracao futura para agenda fixa por data.

Nesse caso:

- `selectionMode = "date"`
- `date` precisa ser unica entre itens `published`

## Recomendacao pragmatica

Na primeira entrega:

- manter `rotation` como fluxo principal
- manter `date` como capacidade futura do modelo

Isso reduz mudanca funcional durante a migracao da persistencia.

## Contratos tecnicos sugeridos

## Contrato de repositorio canonico

```ts
type DevotionalWriteRepository = {
  createDraft(input: CreateDevotionalInput): Promise<DevotionalRecord>;
  updateDraft(id: string, input: UpdateDevotionalInput): Promise<DevotionalRecord>;
  markPublishing(id: string): Promise<DevotionalRecord>;
  markPublished(id: string, meta: PublishSuccessMeta): Promise<DevotionalRecord>;
  markSyncFailed(id: string, errorMessage: string): Promise<DevotionalRecord>;
  archive(id: string): Promise<DevotionalRecord>;
}
```

## Contrato de leitura publica

```ts
type PublishedDevotionalRepository = {
  listPublished(): Promise<readonly Devotional[]>;
  getPublishedByPublicId(publicId: string): Promise<Devotional | null>;
}
```

## Contrato do publicador mobile

```ts
type DevotionalPublisher = {
  publishToMobile(record: DevotionalRecord): Promise<void>;
  removeFromMobile(publicId: string): Promise<void>;
}
```

## Contrato do cache mobile

```ts
type MobileDevotionalCache = {
  read(): Promise<readonly Devotional[]>;
  write(devotionals: readonly Devotional[]): Promise<void>;
}
```

## Estrategia offline do mobile

O projeto tem requisito forte de comportamento offline.

Por isso, a leitura mobile nao pode depender apenas da rede.

### Recomendacao

Implementar duas camadas:

1. leitura remota do `Firebase`
2. cache local explicito do ultimo payload valido

## Fonte do cache local

Opcao recomendada:

- manter um cache serializado no device para o ultimo conjunto valido de devocionais publicados

Se a configuracao escolhida do SDK Firebase oferecer cache local compativel com o ambiente final do app, ele pode complementar a estrategia. Ainda assim, o plano continua recomendando um cache explicito para o payload funcional do devocional.

## Comportamento esperado offline

- se houver cache valido, o app continua exibindo o devocional
- se nao houver cache e nem conteudo remoto, o app cai para fallback local controlado apenas durante a transicao
- falhas remotas nao devem quebrar a Home

## Migracao de `packages/content`

`packages/content` nao deve sumir de uma vez.

Plano de transicao:

### Etapa 1

- manter `packages/content` como origem atual
- criar seed para `Postgres`

### Etapa 2

- popular `Postgres`
- validar contagem, ordem e integridade

### Etapa 3

- publicar para `Firebase`
- validar que mobile recebe o mesmo conjunto

### Etapa 4

- trocar leitura web para backend
- trocar leitura mobile para `Firebase`

### Etapa 5

- manter `packages/content` apenas como fallback de seguranca e fixture

## Seed inicial

O seed precisa ser:

- idempotente
- deterministico
- capaz de preservar identificadores estaveis

O ideal e derivar `publicId`, `slug` e `rotationIndex` de maneira previsivel a partir do conjunto atual.

## Observabilidade e operacao

## Logs obrigatorios

- criacao de rascunho
- atualizacao de rascunho
- publicacao iniciada
- publicacao concluida
- publicacao falhou
- reprocessamento de outbox
- remocao ou arquivamento

## Metricas desejaveis

- quantidade de devocionais `draft`
- quantidade de devocionais `publishing`
- quantidade de devocionais `published`
- quantidade de jobs `failed`
- tempo medio entre `publishing` e `published`

## Alertas recomendados

- job de publicacao com falha repetida
- item preso em `publishing`
- divergencia de contagem entre `published` no `Postgres` e documentos no `Firebase`

## Seguranca

### Postgres

- acesso apenas pelo backend
- nenhuma credencial de banco exposta ao client

### Firebase

- escrita apenas pelo backend com credenciais seguras
- leitura mobile restrita aos documentos publicados
- clientes mobile nao devem ter permissao de escrita dos devocionais

## Variaveis de ambiente sugeridas

### Backend

- `DATABASE_URL`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`

### Web

- `EXPO_PUBLIC_API_BASE_URL` ou equivalente

### Mobile

- configuracoes publicas do projeto Firebase para leitura
- chave de ambiente para habilitar fallback, se necessario

Os nomes exatos podem mudar, mas a separacao entre segredo do servidor e configuracao publica deve ser mantida.

## Fases de implementacao

## Fase D0: alinhamento de regras

**Objetivo:** fechar as decisoes que afetam o desenho da persistencia.

**Entregaveis**

- fonte canonica definida
- estrategia offline definida
- regra de publicacao definida
- escolha do `Firestore` confirmada

**Tarefas**

- confirmar que `Postgres` e a origem canonica
- confirmar que mobile nao escreve devocionais
- confirmar manutencao do modo rotativo

## Fase D1: modelagem de dominio

**Objetivo:** preparar o dominio para sair do conteudo local.

**Entregaveis**

- tipos persistidos novos
- invariantes definidas
- contratos de repositorio definidos

**Tarefas**

- evoluir tipos de `Devotional`
- definir `selectionMode`
- definir `publicationStatus`
- definir `version` e `checksum`

## Fase D2: bootstrap do backend

**Objetivo:** criar a superficie servidora do conteudo.

**Entregaveis**

- `apps/server` criado
- camada HTTP minima
- configuracao base do backend

**Tarefas**

- criar workspace
- configurar TypeScript, lint e scripts
- definir rotas iniciais de devocionais

## Fase D3: Prisma e Postgres

**Objetivo:** materializar a base canonica.

**Entregaveis**

- `schema.prisma`
- migracoes
- repositorio Prisma

**Tarefas**

- modelar `devotionals`
- modelar `devotional_publication_jobs`
- gerar client Prisma
- criar migracao inicial

## Fase D4: seed e migracao do conteudo local

**Objetivo:** carregar no banco o conteudo atual.

**Entregaveis**

- script de seed
- dados importados
- verificacao de integridade

**Tarefas**

- mapear dados atuais
- gerar `publicId`, `slug` e `rotationIndex`
- rodar seed idempotente
- comparar contagem e ordem com `packages/content`

## Fase D5: pipeline de publicacao

**Objetivo:** sincronizar o publicado para o `Firebase`.

**Entregaveis**

- tabela de outbox
- worker ou job de publicacao
- publicador para `Firestore`

**Tarefas**

- persistir jobs de publicacao
- implementar `upsert` idempotente no `Firebase`
- tratar retries e falhas

## Fase D6: leitura web remota

**Objetivo:** remover a dependencia da web em conteudo local.

**Entregaveis**

- web lendo via backend
- hook ou client de dados ajustado
- tratamento de loading e erro

**Tarefas**

- criar client HTTP
- adaptar hooks atuais
- usar apenas devocionais `published`

## Fase D7: leitura mobile remota

**Objetivo:** fazer o mobile consumir a projecao publicada.

**Entregaveis**

- cliente Firebase no mobile
- adaptacao do hook principal
- cache local funcional

**Tarefas**

- integrar leitura da colecao
- ordenar por `rotationIndex`
- persistir cache local
- tratar falha remota sem quebrar a UI

## Fase D8: cutover e limpeza

**Objetivo:** concluir a migracao com rollback seguro.

**Entregaveis**

- `packages/content` fora do caminho principal
- fallback controlado
- documentacao operacional

**Tarefas**

- ativar leitura remota por padrao
- manter fallback temporario
- registrar plano de rollback

## Estrategia de rollout

1. criar backend e modelagem
2. subir `Prisma + Postgres`
3. importar os devocionais atuais
4. criar outbox e publicador
5. publicar para `Firebase`
6. trocar leitura web
7. trocar leitura mobile
8. manter fallback controlado por um ciclo
9. remover dependencia principal de conteudo local

## Estrategia de rollback

Se a leitura remota falhar em producao:

- web volta temporariamente para fallback local controlado
- mobile usa cache local e, em ultimo caso, fallback local
- pipeline de publicacao e pausado ate correcoes

O objetivo do rollback e preservar a exibicao do devocional, mesmo que a persistencia remota esteja instavel.

## Testes necessarios

## Unitarios

- validacao de invariantes do modelo
- serializacao para `Firebase`
- regra de incremento de `version`
- regra de `checksum`

## Integracao backend

- CRUD no `Postgres`
- criacao de outbox no publish
- transicao `publishing -> published`
- transicao `publishing -> sync_failed`

## Integracao mobile/publicacao

- `upsert` idempotente no `Firebase`
- remocao ou arquivamento
- leitura ordenada por `rotationIndex`

## Regressao de produto

- web continua exibindo o mesmo devocional do dia
- mobile continua exibindo o mesmo devocional do dia
- comportamento offline do mobile continua aceitavel

## Checklist manual

- salvar rascunho
- atualizar rascunho
- publicar item novo
- republicar item alterado
- arquivar item publicado
- validar leitura web
- validar leitura mobile online
- validar leitura mobile offline com cache
- validar reprocessamento de falha de sync

## Decisoes de produto ainda abertas

- a web tera interface de cadastro/edicao agora ou apenas leitura remota?
- o mobile continuara baixando a colecao inteira publicada ou apenas um subconjunto?
- o fallback local sera removido totalmente ou mantido por seguranca?
- quando o modo por data entrar, ele substitui o rotativo ou convivera com ele?

Estas decisoes impactam superficie de UI e volume de leitura, mas nao mudam a decisao principal de arquitetura.

## Riscos principais

### Risco 1: duas fontes de verdade

**Mitigacao:** manter `Postgres` como origem canonica e `Firebase` como projecao.

### Risco 2: escrita dupla sem consistencia

**Mitigacao:** usar outbox e publicacao idempotente, nao dual write direta.

### Risco 3: mobile quebrar offline

**Mitigacao:** manter cache local explicito e fallback temporario.

### Risco 4: web e mobile exibirem versoes diferentes

**Mitigacao:** considerar `published` apenas apos sync bem-sucedido.

### Risco 5: migracao romper a regra atual do devocional do dia

**Mitigacao:** preservar `packages/core` e `rotationIndex` na primeira entrega.

## Criterios de aceite

- um rascunho salvo fica persistido no `Postgres`
- um publish cria evento de publicacao rastreavel
- um devocional publicado fica disponivel de forma consistente em web e mobile
- a web le apenas registros `published`
- o mobile le apenas a projecao publicada no `Firebase`
- o mobile continua funcional com cache local quando a rede falhar
- falhas de sincronizacao ficam visiveis e reprocessaveis
- `lint`, `typecheck`, `test` e `build` passam no escopo alterado

## Checklist de implementacao

- [ ] Confirmar `Postgres` como fonte canonica do conteudo editorial
- [ ] Confirmar `Firestore` como projecao mobile
- [x] Criar `apps/server`
- [x] Definir tipos persistidos e invariantes de dominio
- [x] Criar schema Prisma para `devotionals`
- [x] Criar schema Prisma para `devotional_publication_jobs`
- [x] Implementar repositorio Prisma
- [x] Criar seed idempotente a partir de `packages/content`
- [ ] Implementar fluxo `draft`
- [x] Implementar fluxo `publish`
- [x] Implementar outbox de publicacao
- [x] Implementar publicador para `Firebase`
- [x] Implementar tratamento de retry e `sync_failed`
- [x] Adaptar leitura web para backend
- [x] Adaptar leitura mobile para `Firebase`
- [x] Implementar cache local mobile
- [ ] Validar que web e mobile exibem o mesmo conjunto publicado
- [ ] Documentar variaveis de ambiente
- [ ] Documentar operacao e rollback
- [x] Criar testes unitarios e de integracao necessarios

## Definicao de pronto

Esta frente estara pronta quando:

- o conteudo editorial estiver persistido no `Postgres`
- a publicacao para `Firebase` estiver confiavel e observavel
- web e mobile consumirem apenas o conteudo publicado
- a regra do devocional do dia continuar consistente entre as plataformas
- o mobile tiver comportamento offline previsivel
- a operacao estiver documentada com rollback e reprocessamento
