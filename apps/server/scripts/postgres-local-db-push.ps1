$ErrorActionPreference = "Stop"

. (Join-Path $PSScriptRoot "postgres-local.config.ps1")

$env:DATABASE_URL = $Script:DatabaseUrl
pnpm exec prisma db push --skip-generate

