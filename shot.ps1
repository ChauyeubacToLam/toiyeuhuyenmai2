# Chup man hinh headless de kiem tra hinh anh: .\shot.ps1 <camId> [w] [h]
param([string]$cam = 'overview', [int]$w = 1600, [int]$h = 1000)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$outDir = Join-Path $root 'shots'
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory $outDir | Out-Null }
$out = Join-Path $outDir "$cam.png"
if (Test-Path $out) { Remove-Item $out -Force }
$url = 'file:///' + ($root -replace '\\','/') + "/index.html?cam=$cam&shot=1"
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$argStr = "--headless=new --no-first-run --no-default-browser-check --window-size=$w,$h --screenshot=`"$out`" --virtual-time-budget=20000 --timeout=30000 --hide-scrollbars `"$url`""
cmd /c "`"$edge`" $argStr >nul 2>&1"
if (Test-Path $out) { Write-Output "OK: $out ($([math]::Round((Get-Item $out).Length/1KB)) KB)" }
else { Write-Output "FAILED: $cam" }
