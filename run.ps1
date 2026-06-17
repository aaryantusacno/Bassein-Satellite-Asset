$ErrorActionPreference = "Stop"
if (-not (Test-Path "node.zip")) {
    Write-Host "Downloading Node.js..."
    Invoke-WebRequest -Uri "https://nodejs.org/dist/v20.15.0/node-v20.15.0-win-x64.zip" -OutFile "node.zip"
}
if (-not (Test-Path "node")) {
    Write-Host "Extracting Node.js..."
    Expand-Archive -Path "node.zip" -DestinationPath "node"
}
$env:PATH = "$pwd\node\node-v20.15.0-win-x64;" + $env:PATH
Write-Host "Node version: $(node -v)"
Write-Host "npm version: $(npm -v)"
Write-Host "Running npm install..."
npm install
Write-Host "Running dev server..."
npm run dev
