param([int]$Port = 8080)
$url = "http://127.0.0.1:$Port/Certificate/sivaganesh-mu9bu3eqne.html"
Write-Host "Starting INSYRAA Ambassador Certificate server at $url" -ForegroundColor Green
Start-Process $url
python (Join-Path $PSScriptRoot "serve.py") $Port
