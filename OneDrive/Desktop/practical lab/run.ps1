# Start the server as a background job
$job = Start-Job -ScriptBlock { node server.js }

# Wait for server and in-memory MongoDB to start
Write-Host "Starting server with in-memory MongoDB..."
Write-Host "Waiting 30 seconds for initialization..."
Start-Sleep -Seconds 30

# Run the tests
Write-Host "Running API tests..."
node test-api.js

# Capture exit code and cleanup
$exitCode = $LASTEXITCODE
Stop-Job $job
Remove-Job $job

if ($exitCode -eq 0) {
  Write-Host "`nAll tests completed successfully!" -ForegroundColor Green
} else {
  Write-Host "`nTests failed with exit code $exitCode" -ForegroundColor Red
}

exit $exitCode
