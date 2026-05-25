param(
    [string]$InputPng = "Melo School OS - Sales One Pager.png",
    [string]$OutputPdf = "Melo School OS - Sales One Pager.pdf",
    [int]$ResolutionDpi = 300
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

function Resolve-FromScriptDir([string]$PathValue) {
    if ([System.IO.Path]::IsPathRooted($PathValue)) { return $PathValue }
    return Join-Path $ScriptDir $PathValue
}

$InputPath = Resolve-FromScriptDir $InputPng
$OutputPath = Resolve-FromScriptDir $OutputPdf

if (!(Test-Path $InputPath)) {
    throw "Input PNG not found: $InputPath"
}

$Python = Get-Command python -ErrorAction SilentlyContinue
if (!$Python) {
    $Python = Get-Command py -ErrorAction SilentlyContinue
}
if (!$Python) {
    throw "Python was not found. Install Python or add it to PATH."
}

$Code = @'
from pathlib import Path
from PIL import Image
import sys

src = Path(sys.argv[1])
out = Path(sys.argv[2])
dpi = int(sys.argv[3])

img = Image.open(src)

# Flatten transparency onto white so the PDF renders consistently everywhere.
if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
    rgba = img.convert("RGBA")
    bg = Image.new("RGB", rgba.size, (255, 255, 255))
    bg.paste(rgba, mask=rgba.getchannel("A"))
    img = bg
else:
    img = img.convert("RGB")

# This intentionally creates the PDF from the already-exported PNG.
# It avoids Chrome's print-to-PDF scaling/compression differences.
img.save(out, "PDF", resolution=float(dpi))
print(out)
'@

$TempScript = Join-Path $env:TEMP "png_to_pdf_$([guid]::NewGuid().ToString('N')).py"
try {
    Set-Content -Path $TempScript -Value $Code -Encoding UTF8
    & $Python.Source $TempScript $InputPath $OutputPath $ResolutionDpi
    if ($LASTEXITCODE -ne 0) { throw "PNG to PDF conversion failed." }
    if (!(Test-Path $OutputPath)) { throw "PDF was not created: $OutputPath" }
    Write-Host "Converted PNG to PDF: $OutputPath"
}
finally {
    Remove-Item $TempScript -Force -ErrorAction SilentlyContinue
}
