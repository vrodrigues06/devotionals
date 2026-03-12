# Plano do Projeto Monorepo

## Projeto

**Nome sugerido:** App Devocional Cristão  
**Versão alvo:** V0 / MVP  
**Objetivo:** publicar um app Android simples, funcional e evolutivo, focado em um devocional diário com persistência local.

## Visão do MVP

O MVP deve resolver apenas o fluxo essencial:

1. Exibir um devocional diário
2. Permitir iniciar a leitura
3. Permitir concluir o devocional
4. Salvar o histórico local por dia

Nada além disso entra na primeira versão.

## Escopo do MVP

### Funcionalidades incluídas

- Exibição de uma mensagem bíblica diária
- Exibição de versículo
- Exibição de referência bíblica
- Exibição de reflexão curta
- Botão `Iniciar devocional`
- Botão `Concluir devocional`
- Indicador visual de status do dia
- Persistência local do status por data
- Histórico salvo em armazenamento local

### Fora de escopo nesta versão

- Login
- Sincronização em nuvem
- Notificações push
- Streak
- Favoritos
- Modo escuro
- Painel admin
- Geração de conteúdo por IA
- Backend

## Stack Recomendada

### Aplicação

- React Native
- Expo
- TypeScript

### Persistência

- AsyncStorage

### Organização do repositório

- Monorepo com `pnpm workspaces`

### Qualidade

- ESLint
- Prettier
- TypeScript strict

## Princípios de arquitetura

- Começar simples, com apenas um app executável
- Separar domínio, conteúdo e app para permitir crescimento sem retrabalho
- Evitar backend no MVP
- Priorizar publicabilidade e manutenção
- Preparar o terreno para futura expansão para web/admin sem construir isso agora

## Estrutura proposta do monorepo

```text
devotional/
  apps/
    mobile/
  packages/
    core/
    content/
    config/
  docs/
    plano-monorepo-mvp.md
```

## Papel de cada workspace

### `apps/mobile`

Aplicativo React Native com Expo.  
Responsável por interface, navegação futura, estado de tela e integração com os pacotes compartilhados.

### `packages/core`

Camada de domínio do projeto.  
Deve conter:

- Tipos
- Regras de negócio
- Seleção do devocional do dia
- Regras de status
- Chaves de storage
- Serviços de persistência abstraídos

### `packages/content`

Conteúdo local do app.  
Deve conter:

- Lista JSON/TS dos devocionais
- Funções para leitura do conteúdo
- Estrutura pronta para futura troca por CMS, Firebase ou Supabase

### `packages/config`

Configurações compartilhadas do monorepo.  
Pode concentrar:

- `tsconfig`
- `eslint`
- `prettier`

## Estrutura interna inicial do app mobile

```text
apps/mobile/src/
  screens/
    HomeScreen.tsx
  components/
    DevotionalCard.tsx
    ReflectionText.tsx
    StatusBadge.tsx
    PrimaryButton.tsx
  hooks/
    useDailyDevotional.ts
  state/
    devotional-session.ts
  theme/
    colors.ts
    spacing.ts
    typography.ts
  utils/
    date.ts
```

## Fluxo do usuário

1. Usuário abre o app
2. O app identifica a data atual
3. O app busca o devocional correspondente
4. O app consulta o status salvo para a data atual
5. A tela exibe versículo, referência, reflexão e status
6. Usuário toca em `Iniciar devocional`
7. Status do dia muda para `em andamento`
8. Usuário lê o conteúdo
9. Usuário toca em `Concluir devocional`
10. Status do dia muda para `concluído`
11. Histórico do dia é salvo localmente

## Arquitetura funcional do MVP

### Tela principal

Haverá apenas uma tela:

- `HomeScreen`

### Componentes dessa tela

- Card do versículo
- Texto da reflexão
- Botão `Iniciar devocional`
- Botão `Concluir devocional`
- Indicador `Concluído`

## Estratégia para o devocional diário

Existem duas abordagens possíveis:

### Opção 1: devocional fixo por data

Cada registro é associado diretamente a uma data.

**Vantagens**

- Controle editorial total
- Fácil planejar calendários sazonais
- Fácil substituir conteúdo em datas específicas

**Desvantagens**

- Exige cadastro manual por data
- Pode gerar dias vazios se o calendário não estiver completo

### Opção 2: devocional rotativo

O app usa uma lista finita de devocionais e calcula qual item mostrar com base no dia do ano.

**Vantagens**

- Mais rápido de publicar
- Não exige calendário manual
- Evita falhas por datas sem conteúdo

**Desvantagens**

- Menor controle editorial por data
- Conteúdo eventualmente se repete

## Recomendação para o MVP

Usar **devocional rotativo** no lançamento.

Motivo:

- reduz esforço operacional
- acelera a publicação
- mantém o app sempre funcional

Estratégia de evolução:

- manter o tipo de conteúdo preparado para suportar `date` opcional
- no futuro, migrar para calendário fixo sem quebrar a estrutura atual

## Modelo de dados sugerido

### Devocional

```ts
export type Devotional = {
  id: string;
  date?: string;
  verse: string;
  reference: string;
  reflection: string;
};
```

### Status diário

```ts
export type DevotionalStatus = "not_started" | "in_progress" | "completed";
```

### Histórico salvo

```ts
export type DevotionalHistory = Record<
  string,
  {
    status: DevotionalStatus;
    startedAt?: string;
    completedAt?: string;
  }
>;
```

## Persistência local

O MVP usará `AsyncStorage`.

### Chaves sugeridas

- `@devotional/history`

### Comportamento esperado

- Ao abrir o app, carregar o histórico salvo
- Ao tocar em `Iniciar`, salvar a data com status `in_progress`
- Ao tocar em `Concluir`, salvar a data com status `completed`
- Ao reabrir o app no mesmo dia, o status deve ser restaurado

## Regras de negócio

- Deve existir apenas um devocional exibido por dia
- O devocional do dia é definido pela regra do pacote `core`
- O botão `Iniciar devocional` só aparece quando o status estiver `not_started`
- O botão `Concluir devocional` aparece quando o status estiver `in_progress`
- Se o dia já estiver concluído, exibir badge de concluído
- O histórico deve ser salvo por data no formato `YYYY-MM-DD`
- O app deve funcionar offline

## Experiência de interface

### Objetivo da UI

Criar uma experiência limpa, reverente e acolhedora.

### Direção visual

- Tela única
- Tipografia legível
- Hierarquia clara entre versículo, referência e reflexão
- Botões grandes e objetivos
- Destaque visual para o status do dia
- Interface sem excesso de elementos
- Para o fluxo de leitura do devocional, seguir a paleta definida em `docs/guia-cores-leitura-devocional.md`

## Plano de implementação

### Fase 1: fundação do monorepo

**Objetivo:** preparar a base técnica do projeto

**Entregáveis**

- Monorepo configurado com workspaces
- App Expo criado em `apps/mobile`
- Pacotes `core`, `content` e `config`
- TypeScript compartilhado
- Scripts básicos de lint e typecheck

**Tarefas**

- Definir package manager do monorepo
- Criar estrutura de pastas
- Inicializar Expo com TypeScript
- Configurar aliases/imports entre workspaces
- Configurar lint e formatação

### Fase 2: domínio e conteúdo

**Objetivo:** modelar os dados e a lógica do devocional diário

**Entregáveis**

- Tipo `Devotional`
- Tipo `DevotionalHistory`
- Lista inicial de devocionais
- Função para obter o devocional do dia
- Serviço de leitura e escrita do histórico

**Tarefas**

- Criar schema de conteúdo
- Inserir conteúdo inicial
- Implementar lógica rotativa por data
- Implementar adaptador de storage
- Definir testes unitários do domínio

### Fase 3: interface do MVP

**Objetivo:** construir a tela principal e o fluxo do usuário

**Entregáveis**

- `HomeScreen`
- Card do versículo
- Reflexão
- Botão `Iniciar devocional`
- Botão `Concluir devocional`
- Badge de concluído

**Tarefas**

- Criar componentes base
- Integrar tela ao pacote `core`
- Integrar persistência com AsyncStorage
- Tratar estados `not_started`, `in_progress` e `completed`
- Ajustar UX para carregamento e estado vazio

### Fase 4: validação e publicação

**Objetivo:** deixar o app pronto para build e envio Android

**Entregáveis**

- Build Android funcional
- Ícone, splash e nome do app configurados
- Teste manual do fluxo principal
- Checklist de publicação

**Tarefas**

- Configurar `app.json` / `app.config`
- Configurar identificador Android
- Validar build local/cloud
- Revisar conteúdo inicial
- Preparar release para Google Play

## Critérios de aceite do MVP

- O app abre sem login
- O app mostra o devocional do dia
- O usuário consegue iniciar a leitura
- O usuário consegue concluir a leitura
- O status fica salvo ao fechar e reabrir o app
- O histórico fica persistido localmente
- O app funciona offline
- O app gera build Android publicável

## Checklist técnico

- Monorepo configurado
- Expo funcionando
- TypeScript validando
- AsyncStorage integrado
- Conteúdo local carregando
- Status diário persistindo
- UI principal responsiva
- Build Android gerada

## Riscos e mitigação

### Risco 1: monorepo excessivamente complexo para um MVP pequeno

**Mitigação:** usar monorepo mínimo, com apenas um app executável e poucos pacotes compartilhados.

### Risco 2: conteúdo insuficiente para manter a percepção de valor

**Mitigação:** lançar com uma base inicial curada de devocionais rotativos.

### Risco 3: perda de estado por implementação frágil de storage

**Mitigação:** centralizar persistência no pacote `core` e validar o fluxo de reabertura do app.

### Risco 4: atraso na publicação por configuração Android

**Mitigação:** preparar desde cedo `applicationId`, ícones, splash e pipeline de build.

## Roadmap pós-MVP

Esses itens ficam explicitamente fora da V0, mas já orientam a evolução do monorepo:

### V1

- Histórico visual
- Streak de dias consecutivos
- Notificação diária

### V2

- Login
- Sincronização em nuvem
- Backup do progresso

### V3

- Painel admin web
- Gerenciamento de conteúdo
- Integração com IA para apoio editorial

## Estrutura alvo futura do monorepo

```text
devotional/
  apps/
    mobile/
    admin/
  packages/
    core/
    content/
    ui/
    config/
  docs/
```

## Sequência prática recomendada

1. Criar o monorepo mínimo
2. Subir o app mobile com Expo
3. Modelar domínio e conteúdo
4. Implementar a HomeScreen
5. Persistir status com AsyncStorage
6. Validar fluxo completo no Android
7. Preparar build e publicação

## Definição de pronto

O MVP estará pronto quando:

- houver uma build Android instalável
- a tela principal estiver funcional
- o devocional do dia for exibido corretamente
- o usuário puder iniciar e concluir
- o histórico permanecer salvo entre sessões

## Referências úteis

- Inspiração de conteúdo e posicionamento: [Bible Way](https://www.bibleway.com.br/)
- Expo monorepo: [https://docs.expo.dev/guides/monorepos/](https://docs.expo.dev/guides/monorepos/)
- Expo submit Android: [https://docs.expo.dev/submit/android/](https://docs.expo.dev/submit/android/)
- AsyncStorage: [https://react-native-async-storage.github.io/async-storage/](https://react-native-async-storage.github.io/async-storage/)

## Resumo executivo

Este projeto deve nascer como um **monorepo enxuto**, com foco total em um único app mobile publicado com Expo, armazenamento local via AsyncStorage e uma única tela principal. A arquitetura proposta já deixa espaço para evolução futura, mas sem antecipar complexidade desnecessária. O objetivo da V0 é simples: **publicar rápido, funcionar offline e validar o valor do devocional diário**.
