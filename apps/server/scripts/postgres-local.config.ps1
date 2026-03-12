$Script:PgBin = "C:\Program Files\PostgreSQL\15\bin"
$Script:Port = 5440
$Script:DatabaseName = "devotional_prisma_local"
$Script:DataDir = Join-Path $PSScriptRoot "..\..\..\output\postgres-prisma-local"
$Script:LogFile = Join-Path $PSScriptRoot "..\..\..\output\postgres-prisma-local.log"
$Script:DatabaseUrl = "postgresql://postgres@127.0.0.1:$($Script:Port)/$($Script:DatabaseName)?schema=public"

function Test-LocalPostgresReady {
  $null = & "$Script:PgBin\pg_isready.exe" -h 127.0.0.1 -p $Script:Port
  return $LASTEXITCODE -eq 0
}

function Wait-LocalPostgresReady {
  param(
    [int]$TimeoutSeconds = 15
  )

  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)

  while ((Get-Date) -lt $deadline) {
    if (Test-LocalPostgresReady) {
      return
    }

    Start-Sleep -Milliseconds 300
  }

  throw "Temporary PostgreSQL instance did not become ready on port $Script:Port."
}
