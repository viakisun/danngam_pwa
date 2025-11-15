# PowerShell script to start development server on port 3100
# This script kills any existing process on port 3100 before starting

$port = 3100

Write-Host "Checking for processes on port $port..." -ForegroundColor Yellow

# Find process using the port
$netstat = netstat -ano | findstr :$port
if ($netstat) {
    $lines = $netstat -split "`r`n"
    $pids = @()

    foreach ($line in $lines) {
        if ($line -match '\s+(\d+)$') {
            $pid = $matches[1]
            if ($pid -and $pid -ne "0") {
                $pids += $pid
            }
        }
    }

    # Remove duplicates
    $uniquePids = $pids | Select-Object -Unique

    foreach ($pid in $uniquePids) {
        Write-Host "Killing process $pid on port $port..." -ForegroundColor Red
        try {
            Stop-Process -Id $pid -Force -ErrorAction Stop
            Write-Host "Process $pid killed successfully" -ForegroundColor Green
        } catch {
            Write-Host "Failed to kill process $pid: $_" -ForegroundColor Yellow
        }
    }

    # Wait for port to be freed
    Start-Sleep -Seconds 1
} else {
    Write-Host "Port $port is free" -ForegroundColor Green
}

Write-Host "`nStarting development server on port $port..." -ForegroundColor Cyan
Write-Host "Access your app at: http://localhost:$port" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server`n" -ForegroundColor Yellow

# Start the development server
npm run dev