# Stop all development servers
$ports = @(8081, 3001, 5173)

foreach ($port in $ports) {
    $connection = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($connection) {
        $processId = $connection | Select-Object -ExpandProperty OwningProcess -Unique
        if ($processId) {
            Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
            Write-Host "Stopped process on port $port (PID: $processId)" -ForegroundColor Green
        }
    } else {
        Write-Host "No process found on port $port" -ForegroundColor Gray
    }
}

Write-Host "`nAll development servers stopped." -ForegroundColor Cyan

