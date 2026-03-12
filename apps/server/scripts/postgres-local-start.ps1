$ErrorActionPreference = "Stop"

. (Join-Path $PSScriptRoot "postgres-local.config.ps1")

New-Item -ItemType Directory -Path (Split-Path $Script:DataDir -Parent) -Force | Out-Null

if (-not (Test-Path $Script:DataDir)) {
  & "$Script:PgBin\initdb.exe" -D $Script:DataDir -U postgres -A trust --encoding=UTF8 | Out-Null
}

if (-not (Test-LocalPostgresReady)) {
  & "$Script:PgBin\pg_ctl.exe" -D $Script:DataDir -l $Script:LogFile -o " -p $Script:Port" start | Out-Null
  Wait-LocalPostgresReady
}

& "$Script:PgBin\psql.exe" -h 127.0.0.1 -p $Script:Port -U postgres -d postgres -t -A -c "SELECT 1 FROM pg_database WHERE datname = '$Script:DatabaseName';" |
  ForEach-Object { $_.Trim() } |
  Where-Object { $_ -eq "1" } |
  ForEach-Object { $script:databaseExists = $true }

if (-not $script:databaseExists) {
  & "$Script:PgBin\createdb.exe" -h 127.0.0.1 -p $Script:Port -U postgres $Script:DatabaseName
}

Write-Output "Temporary PostgreSQL instance is ready at $Script:DatabaseUrl"

