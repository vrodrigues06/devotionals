# Teste Manual Android

Este roteiro cobre a validacao manual minima da fase 4 no dispositivo Android.

## Pre-condicoes

- build `preview` gerado com sucesso
- app instalado em dispositivo ou emulador Android
- armazenamento local limpo para primeiro teste

## Checklist de execucao

- [ ] Abrir o app sem login e confirmar carregamento inicial
- [ ] Confirmar exibicao do devocional do dia
- [ ] Confirmar exibicao de versiculo, referencia e reflexao
- [ ] Confirmar exibicao inicial do botao `Iniciar devocional`
- [ ] Tocar em `Iniciar devocional` e verificar status `in_progress`
- [ ] Confirmar exibicao do botao `Concluir devocional`
- [ ] Tocar em `Concluir devocional` e verificar status `completed`
- [ ] Fechar totalmente o app e reabrir no mesmo dia
- [ ] Confirmar restauracao do status salvo
- [ ] Ativar modo offline no dispositivo
- [ ] Reabrir o app offline e confirmar funcionamento do fluxo ja persistido

## Evidencias para registrar

- data do teste
- dispositivo ou emulador utilizado
- versao/build testada
- resultado de cada item do checklist
- bugs encontrados, se houver
