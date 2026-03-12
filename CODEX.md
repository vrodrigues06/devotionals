# CODEX.md

## Finalidade

Este arquivo define como o Codex deve operar neste repositorio.

O plano-base do projeto esta em [docs/plano-monorepo-mvp.md](./docs/plano-monorepo-mvp.md).
As regras gerais de colaboracao estao em [AGENTS.md](./AGENTS.md).

## Prioridades do projeto

1. entregar um MVP mobile publicavel
2. preservar simplicidade arquitetural
3. manter tipagem forte e confiavel
4. garantir qualidade por validacao automatizada

## Fluxo obrigatorio de trabalho

### 1. Entender o contexto antes de alterar

- ler os arquivos relevantes da area afetada
- respeitar a separacao entre app, dominio, conteudo e configuracao
- evitar conclusoes sem verificar a estrutura real do repositorio

### 2. Implementar com tipagem restrita

- nunca usar `any`
- preferir tipos explicitos, unions e contratos reutilizaveis
- usar `unknown` + validacao quando necessario
- nao contornar erro de tipo com cast inseguro
- nao usar `@ts-ignore`

### 3. Manter a arquitetura limpa

- logica de negocio em `packages/core`
- conteudo em `packages/content`
- configuracao compartilhada em `packages/config`
- UI e composicao de tela em `apps/mobile`
- UI e composicao de tela web em `apps/web`
- sempre que alterar uma superficie existente em `apps/mobile`, verificar e aplicar o espelhamento necessario em `apps/web`
- sempre que alterar uma superficie existente em `apps/web`, verificar e aplicar o espelhamento necessario em `apps/mobile`

### 4. Criar testes quando necessario

Criar ou ajustar testes automatizados quando houver:

- regra de negocio nova
- correcao de bug
- mudanca de comportamento observavel
- persistencia ou transformacao de dados

Se a mudanca for pequena e nao justificar um novo teste, isso deve ficar claro na entrega.

### 5. Rodar validacoes obrigatorias

Sempre que houver mudanca em codigo, executar:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Se a alteracao afetar um workspace especifico durante a implementacao, podem ser usados comandos filtrados. Ainda assim, a entrega final deve deixar claro quais validacoes completas foram executadas.

## Regras de qualidade

- preferir codigo simples a abstracoes prematuras
- evitar duplicacao entre workspaces
- nao mover regra de dominio para componentes de interface
- nao aumentar escopo do MVP sem pedido explicito
- manter compatibilidade com funcionamento offline
- tratar `apps/mobile` e `apps/web` como superficies irmas sempre que compartilharem o mesmo fluxo do produto

## Regras de seguranca tecnica

- nao adicionar dependencias sem necessidade clara
- nao ignorar erros de lint, build ou typecheck
- nao considerar trabalho concluido com falha em validacao
- se o repositorio ainda nao possuir scripts de qualidade, a lacuna deve ser apontada e, quando fizer sentido, corrigida

## Padrao esperado de entrega

Toda entrega do Codex deve informar:

- resumo curto do que mudou
- arquivos principais alterados
- testes criados ou ajustados
- comandos executados
- limitacoes ou validacoes pendentes

## Progress tracking

- ao trabalhar com plano de implementacao, manter um checklist markdown no repositorio
- todo item concluido deve ser marcado como `feito` usando `- [x]`
- itens pendentes devem continuar como `- [ ]`
- nao tratar progresso apenas na resposta final; atualizar tambem o arquivo de checklist
- para a fase 4, usar `docs/checklist-fase-4.md` como referencia principal de acompanhamento

## Definicao de pronto

Uma tarefa so esta pronta quando:

- a solucao respeita o plano do monorepo
- a tipagem esta consistente e sem `any`
- os testes necessarios existem
- `lint` passou
- `typecheck` passou
- `test` passou
- `build` passou
