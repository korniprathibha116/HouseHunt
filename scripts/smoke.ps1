$ErrorActionPreference = 'Stop'
$api = 'http://localhost:5000/api'

Write-Host "Smoke test: $api"

Write-Host "1) GET /properties"
try {
  $res = Invoke-RestMethod -Uri "$api/properties" -Method Get
  $res | ConvertTo-Json -Depth 4 | Write-Host
} catch {
  Write-Host "ERROR: $_"
}

Write-Host "2) Login admin"
try {
  $admin = Invoke-RestMethod -Uri "$api/auth/login" -Method Post -Body (@{ email='admin@househunt.local'; password='Password123!' } | ConvertTo-Json) -ContentType 'application/json'
  Write-Host "admin.token: $($admin.token.Substring(0,20))..."
} catch {
  Write-Host "ERROR: $_"
  $admin = $null
}

if ($admin) {
  Write-Host "3) GET /admin/users (admin)"
  try {
    $users = Invoke-RestMethod -Uri "$api/admin/users" -Method Get -Headers @{ Authorization = "Bearer $($admin.token)" }
    $users | ConvertTo-Json -Depth 4 | Write-Host
  } catch { Write-Host "ERROR: $_" }
}

Write-Host "4) Login alice"
try {
  $alice = Invoke-RestMethod -Uri "$api/auth/login" -Method Post -Body (@{ email='alice@example.com'; password='Password1' } | ConvertTo-Json) -ContentType 'application/json'
  Write-Host "alice.token: $($alice.token.Substring(0,20))..."
} catch {
  Write-Host "ERROR: $_"
  $alice = $null
}

if ($alice) {
  Write-Host "5) GET /bookings/my (alice)"
  try {
    $b = Invoke-RestMethod -Uri "$api/bookings/my" -Method Get -Headers @{ Authorization = "Bearer $($alice.token)" }
    $b | ConvertTo-Json -Depth 4 | Write-Host
  } catch { Write-Host "ERROR: $_" }
}

Write-Host "Smoke tests complete."
