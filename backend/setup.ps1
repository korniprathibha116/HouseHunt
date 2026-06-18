Write-Host "Running backend setup..."
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Host "npm not found. Please install Node.js (which includes npm) and re-run this script." -ForegroundColor Yellow
  exit 1
}

Set-Location -Path $PSScriptRoot
npm install
if (-not (Test-Path .env)) {
  Copy-Item .env.example .env -Force
  Write-Host ".env file created from .env.example. Edit .env to set MONGO_URI and JWT_SECRET." -ForegroundColor Green
} else {
  Write-Host ".env already exists." -ForegroundColor Green
}

Write-Host "To start the dev server run: npm run dev" -ForegroundColor Cyan
