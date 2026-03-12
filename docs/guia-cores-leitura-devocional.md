# Guia de Cores do Fluxo de Leitura do Devocional

Este documento define a paleta visual obrigatoria para o fluxo de leitura do devocional.

Objetivo:

- manter a experiencia de leitura calorosa, reverente e silenciosa
- evitar contrastes agressivos ou cores frias no momento de leitura
- preservar uma identidade visual consistente entre mobile, web e futuras evolucoes do leitor

## Referencia visual

A referencia base e a imagem enviada para a tela de leitura, com aparencia de papel claro, tipografia marrom e elementos de interface em tons neutros e terrosos.

## Paleta principal

As cores abaixo devem orientar todo o fluxo de leitura do devocional.

| Token | Uso principal | Hex |
| --- | --- | --- |
| `reading.background` | fundo principal da tela de leitura | `#E5DCC8` |
| `reading.surface` | blocos, areas de texto e secoes elevadas | `#F3ECDD` |
| `reading.surfaceMuted` | faixas auxiliares, rodape e areas secundarias | `#D8CEBB` |
| `reading.title` | titulo principal do devocional | `#6E5536` |
| `reading.text` | corpo do texto | `#7A5730` |
| `reading.textMuted` | labels, metadados e controles discretos | `#AEA28F` |
| `reading.badge` | bloco de nivel, destaque editorial e elementos fortes | `#6D5635` |
| `reading.badgeText` | texto sobre blocos escuros | `#FFFDF8` |
| `reading.controlActive` | controle selecionado e contraste maximo | `#000000` |
| `reading.controlInactive` | controle neutro claro | `#F6F4EF` |
| `reading.controlSoft` | controle neutro quente | `#CDC2B2` |
| `reading.divider` | linhas divisorias e separadores | `#D2C6B1` |

## Hierarquia visual obrigatoria

- O fundo principal do leitor deve usar `reading.background`.
- O conteudo de leitura deve parecer uma folha acolhedora, com blocos em `reading.surface`.
- O titulo do devocional deve usar `reading.title`.
- O texto principal da leitura deve usar `reading.text`.
- Labels discretos, progresso e botoes secundarios devem usar `reading.textMuted`.
- Blocos de destaque editorial, como nivel, secao ou marcador de leitura, devem usar `reading.badge` com `reading.badgeText`.

## Regras de uso no fluxo de leitura

### 1. Tela de abertura da leitura

- fundo em `reading.background`
- cabecalho discreto, sem saturacao forte
- acao de voltar em `reading.textMuted`

### 2. Cabecalho do conteudo

- titulo em `reading.title`
- subtitulo, referencia ou metadados em `reading.textMuted`
- badge de nivel ou secao em `reading.badge`

### 3. Corpo do devocional

- texto corrido sempre em `reading.text`
- evitar preto puro no texto longo
- evitar branco puro como fundo principal do leitor
- manter contraste confortavel e leitura prolongada sem fadiga

### 4. Controles da leitura

- seletores de tema ou contraste podem usar `reading.controlInactive`, `reading.controlActive` e `reading.controlSoft`
- controles nao devem introduzir azul, verde, roxo ou gradientes fora da paleta base

### 5. Rodape e progresso

- area inferior pode usar `reading.surfaceMuted`
- indicadores percentuais e rotulos discretos devem usar `reading.textMuted`
- divisores devem usar `reading.divider`

## O que evitar

- fundos brancos frios
- texto principal em preto puro sobre fundo bege
- acentos azulados, neon ou muito saturados no leitor
- mistura com paletas atuais fora do contexto da leitura
- cards chamativos que quebrem a sensacao de pagina calma

## Diretriz para implementacao

Sempre que houver tela, componente ou estado ligado ao ato de ler o devocional, esta paleta deve prevalecer sobre a paleta geral do app.

Isso inclui:

- tela principal de leitura
- cabecalho do devocional
- corpo do texto
- marcadores de progresso
- estados de foco do leitor
- futuros controles de tamanho de fonte, tema ou paginacao

## Regra de manutencao

Se novas cores forem propostas para o fluxo de leitura, elas devem:

- nascer desta paleta base
- manter temperatura quente e baixa saturacao
- preservar o contraste suave entre fundo, titulo e corpo do texto
- ser registradas neste documento antes de entrar no produto
