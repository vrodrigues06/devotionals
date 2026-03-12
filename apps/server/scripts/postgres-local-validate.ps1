$ErrorActionPreference = "Stop"

& (Join-Path $PSScriptRoot "postgres-local-start.ps1")

try {
  & (Join-Path $PSScriptRoot "postgres-local-db-push.ps1")
  & (Join-Path $PSScriptRoot "postgres-local-smoke.ps1")
} finally {
  & (Join-Path $PSScriptRoot "postgres-local-stop.ps1")
}
