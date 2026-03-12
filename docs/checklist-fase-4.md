# Checklist de Implementacao da Fase 4

Este checklist fecha a fase 4 do plano em [docs/plano-monorepo-mvp.md](./plano-monorepo-mvp.md).

Regra de acompanhamento:

- itens concluidos devem ser marcados como `feito` com `- [x]`
- itens pendentes devem permanecer como `- [ ]`

## Publicacao e configuracao do app

- [x] Definir nome base de publicacao do app e alinhar `name`, `slug` e `version` do Expo como configuracao inicial feita
- [x] Adicionar `icon` do app no projeto e referenciar no `app.json` ou `app.config`
- [x] Adicionar `splash` do app com imagem, resize mode e background adequados
- [x] Revisar configuracoes Android adicionais necessarias para release na configuracao Expo atual
- [ ] Validar e confirmar o identificador Android final para publicacao

## Build Android publicavel

- [x] Configurar pipeline de build para gerar artefato Android instalavel/publicavel
- [ ] Executar build Android de release com sucesso
- [x] Registrar no repositorio qual comando ou fluxo oficial gera o build de release
- [ ] Confirmar que o artefato final atende o criterio de distribuicao Android

## Validacao funcional

- [ ] Testar manualmente o fluxo principal no Android
- [ ] Confirmar no dispositivo que o devocional do dia aparece corretamente
- [ ] Confirmar no dispositivo que `Iniciar devocional` muda o status para `in_progress`
- [ ] Confirmar no dispositivo que `Concluir devocional` muda o status para `completed`
- [ ] Confirmar no dispositivo que fechar e reabrir o app no mesmo dia restaura o status salvo
- [ ] Confirmar no dispositivo que o app continua funcional offline

## Conteudo e readiness

- [x] Revisar a colecao inicial de devocionais para lancamento do MVP
- [x] Definir se a fase 4 exige ampliar ou apenas validar o conteudo atual
- [x] Registrar checklist de release/publicacao para Google Play
- [x] Documentar pendencias conhecidas que nao bloqueiam a publicacao, se houver

## Evidencias de conclusao

- [ ] Registrar no repositorio que o build Android funcional foi validado
- [ ] Registrar no repositorio que o teste manual do fluxo principal foi executado
- [ ] Registrar no repositorio que a fase 4 foi concluida
