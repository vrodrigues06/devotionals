# Plano de Authorization com Better Auth

## Objetivo

Planejar a introducao de autenticacao e autorizacao no monorepo usando `better-auth`, com login social Google disponivel em `apps/web` e `apps/mobile`.

## Contexto

Hoje o repositorio funciona sem login e com persistencia local do progresso diario.

Este plano muda uma premissa importante do projeto:

- deixa de ser um fluxo puramente offline
- passa a exigir um backend de auth
- introduz identidade de usuario compartilhada entre plataformas

Por isso, esta iniciativa deve ser tratada como evolucao pos-MVP, mesmo que o fluxo devocional local continue existindo.

## Resultado esperado

Ao final da implementacao, o repositorio deve ter:

- backend de autenticacao com `better-auth`
- suporte a login com Google
- sessao autenticada na web
- sessao autenticada no mobile Expo
- contratos compartilhados de sessao e usuario
- protecao clara para superficies que exigem usuario autenticado
- documentacao de ambiente, callback URLs e publicacao

## Decisao tecnica principal

Usar `better-auth` como camada central de autenticacao, com:

- provider Google no servidor
- cliente web baseado em browser redirect
- cliente mobile Expo com plugin oficial, deep link e storage seguro

Base tecnica confirmada na documentacao oficial do Better Auth:

- provider Google configurado no servidor com `clientId`, `clientSecret` e `baseURL`
- plugin `@better-auth/expo` no servidor para suportar o fluxo mobile
- plugin `@better-auth/expo/client` no app Expo para sessao e callback por deep link
- login social com `authClient.signIn.social({ provider: "google" })`

## Premissas

- `packages/core` continua concentrando tipos e contratos de dominio
- a regra de negocio devocional nao deve depender diretamente da UI
- a autenticacao deve ser compartilhada entre `web` e `mobile`, mas cada client tera adaptador proprio
- o fluxo local atual nao deve ser quebrado durante a migracao
- a autorizacao inicial sera simples: usuario autenticado ou nao autenticado

## Escopo da primeira fase de auth

### Incluido

- login com Google
- sessao persistida na web
- sessao persistida no mobile
- identificacao do usuario autenticado
- endpoint central de auth no backend
- logout
- tela inicial com CTA de entrar com Google
- protecao do fluxo sincronizado por sessao

### Fora de escopo

- email e senha
- recuperacao de senha
- RBAC complexo
- times, organizacoes ou multi-tenant
- permissao por role editorial
- sincronizacao completa do historico devocional
- painel admin
- vinculacao de multiplos providers

## Arquitetura proposta

## Workspaces e responsabilidades

### Novo app ou servico de auth/backend

Criar um workspace dedicado para o backend de autenticacao. Nome sugerido:

- `apps/server`

Responsabilidades:

- instanciar `better-auth`
- expor rotas HTTP de auth
- configurar cookies, trusted origins e callbacks
- centralizar integracao com Google
- hospedar persistencia de usuarios, contas e sessoes

### `apps/web`

- exibir estado autenticado e nao autenticado
- iniciar login Google via cliente Better Auth
- consumir sessao atual
- aplicar guards de UI

### `apps/mobile`

- iniciar login Google via Better Auth com fluxo Expo
- usar deep link/scheme para retorno do provider
- persistir sessao em storage seguro
- aplicar guards equivalentes aos da web

### `packages/core`

- tipos de sessao expostos para os apps
- contratos de autorizacao e estado autenticado
- funcoes utilitarias puras de gating, se necessario

### Novo pacote compartilhado sugerido

- `packages/auth`

Responsabilidades:

- cliente compartilhado de auth quando a parte reutilizavel fizer sentido
- tipos de sessao, usuario e erros de auth
- mapeamento de variaveis publicas
- helpers sem dependencia de UI

Observacao:

o servidor nao deve ficar dentro de `packages/core`; auth precisa ficar separado do dominio devocional.

## Modelo tecnico de alto nivel

```text
Google OAuth
  -> apps/server (Better Auth)
    -> banco de dados de auth
    -> sessao/cookies/tokens
      -> apps/web
      -> apps/mobile
```

## Decisoes estruturais

### 1. Backend dedicado

`better-auth` precisa de backend proprio para emitir e validar sessoes. O monorepo hoje nao possui isso, entao o plano deve assumir a criacao de um servico HTTP novo.

### 2. Banco para auth

Mesmo mantendo o app devocional simples, auth nao deve usar storage local como fonte de verdade.

Recomendacao inicial:

- SQLite para desenvolvimento local
- Postgres para ambiente publicado

Motivo:

- `better-auth` trabalha melhor com persistencia relacional real para usuarios, sessoes e contas OAuth
- evita improvisar uma camada critica de seguranca

### 3. Sessao por plataforma

Na web:

- sessao baseada em cookies/controlada pelo cliente Better Auth

No mobile Expo:

- sessao via plugin Expo do Better Auth
- retorno do login por deep link
- armazenamento seguro com `expo-secure-store`

### 4. Google como primeiro provider

O primeiro provider social sera Google, com credenciais e redirects separados por ambiente.

## Fluxo da web

1. usuario acessa `apps/web`
2. app consulta sessao atual
3. se nao houver sessao, exibe CTA `Entrar com Google`
4. usuario inicia `signIn.social({ provider: "google" })`
5. browser redireciona para Google
6. Google retorna para o backend Better Auth
7. backend cria/atualiza usuario e sessao
8. app web recebe sessao autenticada
9. UI libera a experiencia autenticada

## Fluxo do mobile

1. usuario abre `apps/mobile`
2. app consulta sessao armazenada com plugin Expo
3. se nao houver sessao, exibe CTA `Continuar com Google`
4. mobile inicia `signIn.social({ provider: "google" })`
5. fluxo OAuth abre navegador/sistema
6. Google retorna para o callback do backend
7. Better Auth redireciona de volta para o scheme do app Expo
8. cliente mobile restaura a sessao no storage seguro
9. UI libera a experiencia autenticada

## Configuracoes necessarias

## Better Auth

- `BETTER_AUTH_URL`
- secret de auth do ambiente
- configuracao do provider Google
- `trustedOrigins` para web e mobile

## Google Cloud

Devem existir credenciais e redirects coerentes com cada superficie:

- web client
- Android client
- iOS client, se o app seguir para iOS depois
- redirect URI do backend Better Auth

## Expo / mobile

- `scheme` do app definido de forma estavel
- plugin/cliente Expo do Better Auth
- `expo-secure-store`
- callback URL padronizada por ambiente

## Variaveis de ambiente sugeridas

### Backend

- `BETTER_AUTH_URL`
- `BETTER_AUTH_SECRET`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `DATABASE_URL`

### Web

- `EXPO_PUBLIC_AUTH_BASE_URL`

### Mobile

- `EXPO_PUBLIC_AUTH_BASE_URL`
- `EXPO_PUBLIC_APP_SCHEME`
- `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`
- `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID` se houver iOS

Observacao:

os nomes exatos podem ser ajustados, mas a separacao entre segredo do servidor e variaveis publicas deve ser mantida.

## Fases de implementacao

## Fase A1: fundacao do backend de auth

**Objetivo:** criar a base servidora que o monorepo ainda nao possui.

**Entregaveis**

- `apps/server` criado
- rotas de auth expostas
- Better Auth inicializado
- persistencia de auth configurada

**Tarefas**

- criar workspace do servidor
- escolher framework HTTP enxuto
- instalar e configurar `better-auth`
- configurar banco de auth
- definir estrategia de deploy do backend

## Fase A2: modelagem compartilhada de auth

**Objetivo:** evitar duplicacao entre web e mobile.

**Entregaveis**

- `packages/auth` criado ou alternativa equivalente definida
- tipos compartilhados de usuario e sessao
- helpers de leitura de estado autenticado

**Tarefas**

- definir contratos publicos de auth
- expor cliente compartilhado onde fizer sentido
- manter separacao entre dominio devocional e auth

## Fase A3: login Google no web

**Objetivo:** habilitar a autenticacao social no navegador.

**Entregaveis**

- cliente web Better Auth configurado
- tela/estado de login
- logout
- sessao recuperada ao recarregar

**Tarefas**

- criar `auth-client` da web
- ligar CTA de login com Google
- proteger areas autenticadas
- tratar loading, erro e sessao expirada

## Fase A4: login Google no mobile Expo

**Objetivo:** habilitar a autenticacao social no app mobile.

**Entregaveis**

- plugin Expo do Better Auth configurado
- scheme/deep link funcional
- storage seguro de sessao
- logout funcional

**Tarefas**

- adicionar `@better-auth/expo` e `expo-secure-store`
- definir `scheme` final do app
- criar cliente mobile de auth
- implementar CTA de login Google
- validar retorno por deep link em dispositivo real

## Fase A5: autorizacao do produto

**Objetivo:** definir o que muda no app quando existe sessao.

**Entregaveis**

- guard de autenticacao compartilhado entre plataformas
- comportamento claro para usuario anonimo e autenticado
- regra de roteamento/entrada definida

**Tarefas**

- decidir se Home sera publica ou protegida
- decidir se progresso devocional sera local, remoto ou hibrido
- definir transicao de usuario anonimo para autenticado

## Fase A6: validacao e readiness

**Objetivo:** fechar a feature com seguranca e reprodutibilidade.

**Entregaveis**

- testes automatizados essenciais
- documentacao de setup Google
- documentacao de variaveis de ambiente
- checklist manual de validacao

**Tarefas**

- testar login web
- testar login mobile
- testar logout nas duas plataformas
- testar sessao persistida
- testar callback invalido e erro de provider

## Decisoes de produto que precisam ser fechadas antes da implementacao completa

- a Home devocional continua acessivel sem login ou passa a exigir autenticacao?
- o progresso atual local sera mantido para anonimos?
- quando o usuario fizer login, o historico local sera migrado ou descartado?
- a web e o mobile vao compartilhar o mesmo historico de leitura desde a primeira entrega de auth?
- o backend de auth tambem hospedara futuras APIs do produto ou sera isolado apenas para identidade?

Sem essas respostas, o login pode ser implementado tecnicamente, mas a experiencia do produto ficara inconsistente.

## Riscos principais

### Risco 1: acoplamento prematuro entre auth e dominio

**Mitigacao:** manter `better-auth` fora de `packages/core` e expor apenas contratos limpos.

### Risco 2: fluxo mobile quebrar em desenvolvimento e release

**Mitigacao:** definir cedo o `scheme`, os redirect URIs e validar em build real, nao apenas no simulador.

### Risco 3: Google OAuth falhar por configuracao de callback

**Mitigacao:** documentar separadamente callbacks de localhost, preview e producao.

### Risco 4: regressao no fluxo atual offline

**Mitigacao:** decidir explicitamente se o modo anonimo continuara existindo antes de conectar auth ao fluxo principal.

### Risco 5: escopo crescer para sincronizacao completa

**Mitigacao:** separar a entrega em duas etapas:

- etapa 1: identidade e sessao
- etapa 2: sincronizacao de dados do devocional

## Recomendacao de rollout

1. entregar backend de auth funcional
2. fechar login Google na web
3. fechar login Google no mobile
4. somente depois conectar auth ao historico/progresso

Essa ordem reduz superficie de erro e facilita diagnostico de callback, sessao e deploy.

## Criterios de aceite

- existe backend de auth versionado no monorepo
- Google login funciona em `apps/web`
- Google login funciona em `apps/mobile`
- logout funciona nas duas plataformas
- sessao e restaurada depois de reabrir web ou app
- variaveis de ambiente e callbacks estao documentados
- testes essenciais cobrem o fluxo critico
- `lint`, `typecheck`, `test` e `build` passam no escopo alterado

## Checklist de implementacao

- [ ] Definir se a autenticacao entra como fase pos-MVP formal do produto
- [ ] Criar `apps/server` para hospedar o Better Auth
- [ ] Definir banco de dados de auth para dev e producao
- [ ] Configurar `better-auth` com provider Google
- [ ] Registrar callback URLs e origens confiaveis de web e mobile
- [ ] Definir `scheme` final do app Expo
- [ ] Criar cliente web de auth
- [ ] Criar cliente mobile de auth com storage seguro
- [ ] Implementar CTA `Entrar com Google` na web
- [ ] Implementar CTA `Continuar com Google` no mobile
- [ ] Implementar leitura e restauracao de sessao nas duas plataformas
- [ ] Implementar logout nas duas plataformas
- [ ] Definir regra de autorizacao da Home e do progresso devocional
- [ ] Documentar setup Google Cloud
- [ ] Documentar variaveis de ambiente
- [ ] Criar testes de regressao para login e sessao
- [ ] Validar login web manualmente
- [ ] Validar login mobile manualmente em dispositivo real

## Definicao de pronto

Esta frente estara pronta quando:

- a infraestrutura de auth estiver publicada
- o login Google funcionar em web e mobile
- o comportamento para usuario anonimo e autenticado estiver definido
- a documentacao operacional estiver completa
- a validacao tecnica necessaria passar
