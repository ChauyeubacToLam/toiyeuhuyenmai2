# Build: ghep cac module src/*.js vao index.template.html -> index.html
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$srcDir = Join-Path $root 'src'
$template = Get-Content (Join-Path $root 'index.template.html') -Raw -Encoding UTF8

$files = Get-ChildItem $srcDir -Filter '*.js' | Sort-Object Name
$parts = @()
foreach ($f in $files) {
    $parts += "// ========== $($f.Name) =========="
    $parts += (Get-Content $f.FullName -Raw -Encoding UTF8)
}
$bundle = $parts -join "`n"

$html = $template.Replace('//==MODULES==//', $bundle)
$outPath = Join-Path $root 'index.html'
[System.IO.File]::WriteAllText($outPath, $html, (New-Object System.Text.UTF8Encoding($false)))
Write-Output "OK: index.html ($([math]::Round((Get-Item $outPath).Length/1KB)) KB, $($files.Count) modules)"

# Kiem tra cu phap bang node (neu co)
$node = Get-Command node -ErrorAction SilentlyContinue
if ($node) {
    $checkPath = Join-Path $env:TEMP 'villa_check.mjs'
    $check = "import * as THREE from 'three';`nimport { OrbitControls } from 'three/addons/controls/OrbitControls.js';`nimport { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';`nconst window={}, document={createElement:()=>({getContext:()=>({})})}, location={search:''};`n" + $bundle
    [System.IO.File]::WriteAllText($checkPath, $check, (New-Object System.Text.UTF8Encoding($false)))
    node --check $checkPath
    if ($LASTEXITCODE -eq 0) { Write-Output "SYNTAX OK" } else { Write-Output "SYNTAX ERROR (xem tren)" }
}
