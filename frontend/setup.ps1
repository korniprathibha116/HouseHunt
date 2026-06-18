Write-Host "Running frontend setup..."
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Host "npm not found. Please install Node.js (which includes npm) and re-run this script." -ForegroundColor Yellow
  exit 1
}

Set-Location -Path $PSScriptRoot
npm install
Write-Host "To start the frontend dev server run: npm run dev" -ForegroundColor Cyan
