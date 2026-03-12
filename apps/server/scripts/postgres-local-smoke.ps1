$ErrorActionPreference = "Stop"

. (Join-Path $PSScriptRoot "postgres-local.config.ps1")

$env:DATABASE_URL = $Script:DatabaseUrl
$env:DEVOTIONAL_SERVER_STORAGE = "prisma"
$env:DEVOTIONAL_MOBILE_PUBLICATION = "noop"
$env:DEVOTIONAL_AUTO_SEED = "true"
$env:PORT = "4110"

$serverProcess = Start-Process -FilePath "node" `
  -ArgumentList "--experimental-specifier-resolution=node", "./dist/main.js" `
  -WorkingDirectory (Join-Path $PSScriptRoot "..") `
  -PassThru `
  -WindowStyle Hidden

try {
  Start-Sleep -Seconds 5

  $health = Invoke-RestMethod -Uri "http://127.0.0.1:4110/health"
  $published = Invoke-RestMethod -Uri "http://127.0.0.1:4110/devotionals/published"
  $dbCounts = & "$Script:PgBin\psql.exe" -h 127.0.0.1 -p $Script:Port -U postgres -d $Script:DatabaseName -t -A -c "SELECT 'devotionals=' || COUNT(*) FROM devotionals UNION ALL SELECT 'publication_jobs=' || COUNT(*) FROM devotional_publication_jobs ORDER BY 1;"

  [pscustomobject]@{
    health = $health.status
    publishedCount = $published.devotionals.Count
    firstTitle = if ($published.devotionals.Count -gt 0) { $published.devotionals[0].title } else { $null }
    dbCounts = @($dbCounts | ForEach-Object { $_.Trim() } | Where-Object { $_.Length -gt 0 })
  } | ConvertTo-Json -Depth 5
} finally {
  if ($null -ne $serverProcess -and -not $serverProcess.HasExited) {
    Stop-Process -Id $serverProcess.Id -Force
  }
}

