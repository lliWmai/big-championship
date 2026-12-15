$ErrorActionPreference = 'Stop'
$workspace = Split-Path $PSScriptRoot
$play = Join-Path $workspace 'Play'
New-Item -ItemType Directory -Force "$play/Game" | Out-Null
Copy-Item "$workspace/web/*" "$play/Game" -Recurse -Force
$compiler = Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
$stage = New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ("championship-" + [guid]::NewGuid()))
Copy-Item "$workspace/desktop/Championship.cs" $stage
Push-Location $stage
try {
    & $compiler /nologo /target:winexe /out:Championship.exe /reference:System.Windows.Forms.dll Championship.cs
    if ($LASTEXITCODE -ne 0) { throw 'Windows build failed' }
    Copy-Item Championship.exe "$play/BIG CHAMPIONSHIP.exe" -Force
} finally { Pop-Location }
