$ErrorActionPreference = "Stop"
try { subst Z: /D } catch {}
subst Z: "$pwd"
Set-Location Z:\
$env:PATH = "Z:\node\node-v20.15.0-win-x64;" + $env:PATH
Write-Host "Running npm install..."
npm install
Write-Host "Running dev server..."
npm run dev
