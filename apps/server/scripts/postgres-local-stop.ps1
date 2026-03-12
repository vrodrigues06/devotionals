$ErrorActionPreference = "Stop"

. (Join-Path $PSScriptRoot "postgres-local.config.ps1")

if (-not (Test-Path $Script:DataDir)) {
  Write-Output "Temporary PostgreSQL data directory was not found."
  exit 0
}

if (-not (Test-LocalPostgresReady)) {
  Write-Output "Temporary PostgreSQL instance is already stopped."
  exit 0
}

& "$Script:PgBin\pg_ctl.exe" -D $Script:DataDir -m immediate stop

