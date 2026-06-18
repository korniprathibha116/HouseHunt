param(
  [string]$Url = 'http://localhost:5000/health',
  [int]$TimeoutSeconds = 60,
  [int]$IntervalSeconds = 2
)

$start = Get-Date
Write-Host "Waiting for $Url (timeout ${TimeoutSeconds}s)"
while (((Get-Date) - $start).TotalSeconds -lt $TimeoutSeconds) {
  try {
    $res = Invoke-RestMethod -Uri $Url -Method Get -ErrorAction Stop
    if ($res.status -eq 'ok') {
      Write-Host "Service ready: $Url"
      exit 0
    }
    Write-Host "Service responded but not ready: $($res | ConvertTo-Json -Depth 2)"
  } catch {
    Write-Host "Waiting... ($($_.Exception.Message))"
  }
  Start-Sleep -Seconds $IntervalSeconds
}

Write-Host "Timed out waiting for $Url"
exit 1
