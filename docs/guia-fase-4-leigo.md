# Guia Leigo da Fase 4

Este guia explica, em linguagem simples, como fechar a fase 4 do MVP do app devocional.

A fase 4 existe para responder esta pergunta:

> o app ja esta pronto para virar um aplicativo Android de verdade?

Se a resposta for "sim", entao a fase 4 terminou.

## O que a fase 4 quer entregar

Pelo plano do projeto, a fase 4 deve deixar o app pronto para build e envio Android.

Na pratica, isso significa:

- o app precisa ter configuracao de publicacao
- o app precisa gerar uma build Android
- o fluxo principal precisa funcionar no celular
- o app precisa continuar funcionando offline
- precisa existir um caminho claro para publicar na Google Play

## O que ja foi feito no projeto

Hoje o repositorio ja tem:

- configuracao inicial de publicacao do Expo
- icone e splash provisórios
- pipeline inicial de build Android com EAS
- checklist da fase 4
- roteiro de teste manual
- revisao inicial do conteudo do MVP

Documentos relacionados:

- `docs/checklist-fase-4.md`
- `docs/release-android.md`
- `docs/teste-manual-android.md`
- `docs/content-review-mvp.md`
- `docs/pendencias-fase-4.md`

## Visao simples do processo

Pense na fase 4 como 5 blocos:

1. deixar o app com cara de produto
2. gerar uma build Android
3. instalar no celular
4. testar tudo manualmente
5. preparar a publicacao na loja

## Bloco 1: deixar o app com cara de produto

Aqui voce ajusta a identidade basica do aplicativo.

### O que verificar

- nome do app
- icone
- splash screen
- identificador Android

### Onde isso esta no projeto

- `apps/mobile/app.json`
- `apps/mobile/assets/`

### O que cada item significa

`name`

- e o nome visivel do aplicativo
- aparece em partes da configuracao e pode aparecer no app instalado

`slug`

- e o nome tecnico usado pelo Expo
- nao precisa ser bonito para o usuario final, mas deve ser consistente

`android.package`

- e o identificador unico do app Android
- funciona como um "CPF" do aplicativo
- depois de publicar, trocar isso pode ser um problema

`icon`

- e o icone do app
- o ideal e usar a arte final da marca antes de publicar

`splash`

- e a tela de abertura do app
- deve ter imagem e cor coerentes com o produto

### O que um leigo precisa fazer aqui

1. decidir o nome final do app
2. decidir se o identificador `com.devotional.app` sera o definitivo
3. substituir os assets provisórios por artes finais, se ja existirem

### Quando esse bloco pode ser marcado como feito

Marque como `feito` quando:

- o nome final estiver decidido
- o identificador Android estiver decidido
- o icone e splash finais estiverem prontos no projeto

## Bloco 2: gerar uma build Android

Uma build e o arquivo que vira app instalavel ou publicavel.

No Android, normalmente voce vai lidar com:

- `APK`: mais comum para teste e instalacao manual
- `AAB`: mais comum para publicacao na Google Play

### O que o projeto usa

O repositorio ja esta preparado para usar EAS Build.

Arquivo:

- `eas.json`

Scripts disponiveis:

- `pnpm --filter @devotional/mobile build:android:preview`
- `pnpm --filter @devotional/mobile build:android:production`

### Diferenca entre preview e production

`preview`

- gera build para teste interno
- serve para instalar e validar no celular

`production`

- gera build para publicacao
- e o caminho para Google Play

### O que voce precisa ter para rodar isso

Voce vai precisar de:

- conta Expo
- login no Expo via terminal
- internet funcionando
- em alguns casos, configuracao de credenciais Android orientada pelo EAS

### Comandos principais

Build de teste:

```bash
pnpm --filter @devotional/mobile build:android:preview
```

Build de publicacao:

```bash
pnpm --filter @devotional/mobile build:android:production
```

### O que esperar quando funcionar

Se der certo, o Expo/EAS vai gerar um artefato Android na nuvem e fornecer:

- link da build
- id da build
- status de sucesso

### Quando esse bloco pode ser marcado como feito

Marque como `feito` quando:

- a build `preview` tiver sido gerada com sucesso
- a build `production` tiver sido gerada com sucesso
- voce tiver guardado o link ou id das builds

## Bloco 3: instalar no celular

Depois da build de teste, o app precisa ser instalado em um Android real ou emulador.

### O jeito mais simples

1. gerar a build `preview`
2. abrir o link da build
3. baixar e instalar no Android

### O que verificar nessa etapa

- o app abre
- o icone aparece corretamente
- a splash abre sem erro
- o app nao fecha sozinho

### Quando esse bloco pode ser marcado como feito

Marque como `feito` quando:

- a build de teste estiver instalada
- o app abrir normalmente no Android

## Bloco 4: testar tudo manualmente

Essa e a parte mais importante para um leigo.

Mesmo que lint, typecheck e testes automatizados passem, isso nao prova sozinho que a experiencia no celular esta correta.

### O que testar

Use o roteiro em:

- `docs/teste-manual-android.md`

### Em linguagem simples, voce precisa verificar

1. o app abre sem pedir login
2. o devocional do dia aparece
3. aparece o botao `Iniciar devocional`
4. ao tocar em iniciar, o status muda
5. aparece o botao `Concluir devocional`
6. ao tocar em concluir, o status muda para concluido
7. se fechar e abrir de novo no mesmo dia, o status continua salvo
8. se ficar sem internet, o app continua funcionando

### Como testar offline

No celular:

1. abra o app uma vez com internet
2. depois ative o modo aviao ou desligue Wi-Fi e dados
3. abra o app de novo
4. veja se o conteudo continua aparecendo
5. veja se o status salvo continua restaurando

### Como registrar o teste

Anote:

- data do teste
- aparelho usado
- se cada item passou ou falhou
- se apareceu algum erro visual ou funcional

### Quando esse bloco pode ser marcado como feito

Marque como `feito` quando:

- todo o checklist manual tiver sido executado
- nao houver bug bloqueante
- o teste offline tiver passado

## Bloco 5: preparar a publicacao na Google Play

Depois que a build e os testes estiverem validados, falta a parte da loja.

### O que normalmente entra aqui

- criar ou usar conta Google Play Console
- preencher nome do app
- descricao curta
- descricao completa
- categoria
- icone final
- capturas de tela
- classificacao indicativa
- politica de privacidade, se for necessaria

### O que este projeto ja tem

Ja existe um fluxo base documentado em:

- `docs/release-android.md`

### O que ainda depende de acao manual

- preencher informacoes na Play Store
- subir o artefato final
- enviar para revisao

### Quando esse bloco pode ser marcado como feito

Marque como `feito` quando:

- a build `production` estiver pronta
- os dados da loja estiverem preenchidos
- o envio para Google Play tiver sido realizado

## Como saber o que ainda falta

Use este arquivo como explicacao e use o checklist abaixo como controle oficial:

- `docs/checklist-fase-4.md`

Regra importante:

- item pronto deve virar `- [x]`
- item nao concluido deve continuar `- [ ]`

## Ordem recomendada para um leigo

Se voce quiser fazer sem se perder, siga exatamente esta ordem:

1. revisar `docs/checklist-fase-4.md`
2. decidir nome final do app e identificador Android
3. trocar icone e splash finais, se necessario
4. rodar `pnpm lint`
5. rodar `pnpm typecheck`
6. rodar `pnpm test`
7. rodar `pnpm build`
8. rodar build Android `preview`
9. instalar no celular
10. executar `docs/teste-manual-android.md`
11. validar offline
12. rodar build Android `production`
13. preencher a Google Play
14. submeter
15. marcar no checklist tudo que foi realmente concluido

## O que ainda nao pode ser "inventado"

Nao marque como `feito` sem prova real nestes casos:

- build Android real
- teste manual em dispositivo
- validacao offline em dispositivo
- confirmacao do identificador final
- submissao para Google Play

## Resumo final

Para um leigo, a fase 4 e isto:

- deixar o app com configuracao de produto
- gerar a build Android
- instalar e testar no celular
- confirmar que funciona offline
- preparar e enviar para a Google Play

Se esses pontos forem concluídos e marcados no checklist, a fase 4 pode ser encerrada.
