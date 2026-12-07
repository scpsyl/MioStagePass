# install_scenejump.ps1 - Auto-locate game directory and install/uninstall MTool_SceneJump.js (v3.0)
# Pure 7-bit ASCII source for 100% compatibility with Windows PowerShell 5.1 across CN / JP / EN / global locales.
# Usage:
#   Install:   powershell -NoProfile -ExecutionPolicy Bypass -File install_scenejump.ps1 [-GameDir "path"]
#   Uninstall: powershell -NoProfile -ExecutionPolicy Bypass -File install_scenejump.ps1 -Uninstall [-GameDir "path"]
param(
    [switch]$Uninstall,
    [string]$GameDir = ""
)
$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$here = Split-Path -Parent $MyInvocation.MyCommand.Path

function Resolve-WwwDir([string]$hint) {
    $candidates = @()
    if ($hint) {
        $candidates += @(
            $hint,
            (Join-Path $hint 'bin\www'),
            (Join-Path $hint 'www')
        )
    }
    $parent1 = Split-Path -Parent $here
    $parent2 = if ($parent1) { Split-Path -Parent $parent1 } else { $null }
    $candidates += @(
        (Join-Path $here 'bin\www'),
        (Join-Path $here 'www'),
        $here
    )
    if ($parent1) {
        $candidates += @(
            (Join-Path $parent1 'bin\www'),
            (Join-Path $parent1 'www'),
            $parent1
        )
    }
    if ($parent2) {
        $candidates += @(
            (Join-Path $parent2 'bin\www'),
            (Join-Path $parent2 'www')
        )
    }
    foreach ($c in $candidates) {
        if ($c -and (Test-Path (Join-Path $c 'js\plugins.js'))) {
            return (Resolve-Path $c).Path
        }
    }
    return $null
}

$www = Resolve-WwwDir $GameDir
if (-not $www) {
    Write-Host "[ERROR] Could not find js\plugins.js!" -ForegroundColor Red
    Write-Host "  [CN] $([regex]::Unescape('\u8bf7\u5c06 MioStagePass \u6587\u4ef6\u5939\u653e\u5728\u6e38\u620f\u6839\u76ee\u5f55\u4e0b\uff08\u4e0e Game.exe \u540c\u7ea7\uff09\u540e\u91cd\u8bd5\u3002'))" -ForegroundColor Yellow
    Write-Host "  [JA] $([regex]::Unescape('MioStagePass \u30d5\u30a9\u30eb\u30c0\u3092\u30b2\u30fc\u30e0\u306e\u30eb\u30fc\u30c8\uff08Game.exe \u3068\u540c\u3058\u968e\u5c64\uff09\u306b\u914d\u7f6e\u3057\u3066\u518d\u5b9f\u884c\u3057\u3066\u304f\u3060\u3055\u3044\u3002'))" -ForegroundColor Yellow
    Write-Host "  [EN] Place the MioStagePass folder inside the game root directory (next to Game.exe) and run again." -ForegroundColor Yellow
    exit 1
}

$plugins = Join-Path $www 'js\plugins.js'
$dst     = Join-Path $www 'js\plugins\MTool_SceneJump.js'
$src     = Join-Path $here 'MTool_SceneJump.js'
$utf8    = New-Object System.Text.UTF8Encoding($false)
$text    = [IO.File]::ReadAllText($plugins, $utf8)
$entry   = '{"name":"MTool_SceneJump","status":true,"description":"[MioStagePass v3.0] All-Scene Sandbox Pass, Home/Abyss QoL & Clean Gallery (CN/JP/EN)","parameters":{}}'
$pattern = ',\s*\r?\n?\{"name":"MTool_SceneJump"[^\r\n]*?\}\}'

$backup = "$plugins.bak_scenejump"
if (-not (Test-Path $backup)) {
    Copy-Item $plugins $backup
}

$text = [regex]::Replace($text, $pattern, '')
if ($Uninstall) {
    [IO.File]::WriteAllText($plugins, $text, $utf8)
    if (Test-Path $dst) { Remove-Item $dst -Force }
    Write-Host "[UNINSTALLED] MTool_SceneJump removed from -> $www" -ForegroundColor Cyan
    Write-Host "  [CN] $([regex]::Unescape('\u5df2\u5378\u8f7d\u63d2\u4ef6\uff0c\u539f\u6e38\u620f\u6587\u4ef6\u5df2\u8fd8\u539f\u3002'))" -ForegroundColor Cyan
    Write-Host "  [JA] $([regex]::Unescape('\u30d7\u30e9\u30b0\u30a4\u30f3\u3092\u89e3\u9664\u3057\u3001\u5143\u306e\u72b6\u614b\u306b\u623b\u3057\u307e\u3057\u305f\u3002'))" -ForegroundColor Cyan
    exit 0
}

if (-not (Test-Path $src)) {
    throw "MTool_SceneJump.js not found in script folder: $src"
}
Copy-Item $src $dst -Force
$idx = $text.LastIndexOf('];')
if ($idx -lt 0) { throw 'Unrecognized plugins.js format (missing closing "];")' }
$head = $text.Substring(0, $idx).TrimEnd()
$text = $head + ",`n" + $entry + "`n" + $text.Substring($idx)
[IO.File]::WriteAllText($plugins, $text, $utf8)

Write-Host "[OK] MioStagePass v3.0 installed -> $dst" -ForegroundColor Green
Write-Host "  [CN] $([regex]::Unescape('\u5b89\u88c5\u6210\u529f\uff01\u8fdb\u5165\u4efb\u610f\u5730\u56fe\u540e\u6309 F10\uff08\u6216 Ctrl+J\uff09\u5373\u53ef\u6253\u5f00\u5168\u573a\u666f\u8df3\u8f6c\u4e0e\u753b\u5eca\u5168\u89e3\u9501\u9762\u677f\u3002'))" -ForegroundColor Cyan
Write-Host "  [JA] $([regex]::Unescape('\u5c0e\u5165\u5b8c\u4e86\uff01\u30de\u30c3\u30d7\u4e0a\u3067 F10\uff08\u307e\u305f\u306f Ctrl+J\uff09\u3092\u62bc\u3059\u3068\u5168\u30b7\u30fc\u30f3\u30b8\u30e3\u30f3\u30d7\uff06\u30ae\u30e3\u30e9\u30ea\u30fc\u89e3\u653e\u304c\u958b\u304d\u307e\u3059\u3002'))" -ForegroundColor Cyan
Write-Host "  [EN] Ready! Enter any map in-game and press F10 (or Ctrl+J) to open SceneJump & Full Gallery." -ForegroundColor Cyan
