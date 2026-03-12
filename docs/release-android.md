# Release Android

Este documento concentra o fluxo de release Android da fase 4.

## Configuracao atual

- App Expo configurado em `apps/mobile/app.json`
- Identificador Android atual: `com.devotional.app`
- Assets de publicacao atuais:
  - `apps/mobile/assets/icon.png`
  - `apps/mobile/assets/adaptive-icon.png`
  - `apps/mobile/assets/splash.png`
  - `apps/mobile/assets/favicon.png`
- Perfis EAS configurados em `eas.json`

## Comandos

Validacoes locais obrigatorias antes de qualquer release:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Build Android preview para instalacao interna:

```bash
npx eas-cli build --platform android --profile preview
```

Build Android production para Google Play:

```bash
npx eas-cli build --platform android --profile production
```

Submit para Google Play:

```bash
npx eas-cli submit --platform android --profile production
```

## Checklist manual de release

- [ ] Confirmar nome final de publicacao do app
- [ ] Confirmar que `com.devotional.app` e o identificador Android final desejado
- [ ] Revisar icone e splash com identidade visual definitiva
- [ ] Executar build `preview` e instalar no Android
- [ ] Executar teste manual completo do fluxo principal
- [ ] Validar comportamento offline no dispositivo
- [ ] Executar build `production`
- [ ] Registrar link ou identificador do artefato gerado
- [ ] Preencher dados de loja e capturas da Play Store
- [ ] Submeter release para Google Play

## Evidencias que ainda precisam ser produzidas

- build preview gerado
- build production gerado
- teste manual em dispositivo Android
- validacao offline em dispositivo Android
- submissao para Google Play

## Documentos de apoio

- `docs/checklist-fase-4.md`
- `docs/guia-fase-4-leigo.md`
- `docs/teste-manual-android.md`
- `docs/content-review-mvp.md`
- `docs/pendencias-fase-4.md`
