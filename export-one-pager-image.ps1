param(
    [string]$InputHtml = "Melo School OS - Sales One Pager.html",
    [string]$OutputBase = "Melo School OS - Sales One Pager",
    [double]$Scale = 0.81,
    [int]$DeviceScaleFactor = 2,
    [int]$WindowWidth = 794,
    [int]$WindowHeight = 1123,
    [int]$PdfResolutionDpi = 300
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

function Resolve-FromScriptDir([string]$PathValue) {
    if ([System.IO.Path]::IsPathRooted($PathValue)) { return $PathValue }
    return Join-Path $ScriptDir $PathValue
}

$InputPath = Resolve-FromScriptDir $InputHtml
$OutputBasePath = Resolve-FromScriptDir $OutputBase
$OutputPng = "$OutputBasePath.png"
$OutputSvg = "$OutputBasePath.svg"
$OutputPdf = "$OutputBasePath.pdf"

if (!(Test-Path $InputPath)) {
    throw "Input HTML not found: $InputPath"
}

$ChromeCandidates = @(
    "C:\Program Files\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
)
$Chrome = $ChromeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (!$Chrome) { throw "Chrome/Edge not found. Install Chrome or update this script's ChromeCandidates." }

$ScaleText = $Scale.ToString([System.Globalization.CultureInfo]::InvariantCulture)
$WidthPct = (100 / $Scale).ToString("0.######", [System.Globalization.CultureInfo]::InvariantCulture)

$Html = Get-Content -Raw -Encoding UTF8 $InputPath
$ExportCss = @"
        <style id="png-single-page-export-fit">
            html, body { width: 210mm; height: 297mm; margin: 0 !important; overflow: hidden !important; background: white !important; }
            body { scrollbar-width: none; }
            body::-webkit-scrollbar { display: none; }
            .page { width: 210mm !important; height: 297mm !important; min-height: 297mm !important; margin: 0 !important; overflow: hidden !important; padding: 14mm !important; }
            .content { transform: scale($ScaleText) !important; transform-origin: top left !important; width: $WidthPct% !important; }
            @page { size: A4; margin: 0; }
        </style>
"@

if ($Html -match "</head>") {
    $Html = $Html -replace "</head>", ($ExportCss + "`n</head>")
} else {
    $Html = $ExportCss + "`n" + $Html
}

# Keep temp HTML beside the source HTML so relative image paths still work.
$InputDir = Split-Path -Parent $InputPath
$TempId = [guid]::NewGuid().ToString("N")
$TempHtml = Join-Path $InputDir ".__onepager_export_$TempId.html"
# Chrome's --screenshot can be fussy with spaces, so write to a safe temp filename first.
$TempPng = Join-Path $InputDir ".__onepager_export_$TempId.png"
$UserDataDir = Join-Path $env:TEMP "chrome-shot-$TempId"

try {
    Set-Content -Path $TempHtml -Value $Html -Encoding UTF8
    $HtmlUrl = ([System.Uri](Resolve-Path $TempHtml).Path).AbsoluteUri

    $Args = @(
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-extensions",
        "--hide-scrollbars",
        "--allow-file-access-from-files",
        "--user-data-dir=$UserDataDir",
        "--window-size=$WindowWidth,$WindowHeight",
        "--force-device-scale-factor=$DeviceScaleFactor",
        "--virtual-time-budget=5000",
        "--screenshot=$TempPng",
        $HtmlUrl
    )

    $Proc = Start-Process -FilePath $Chrome -ArgumentList $Args -Wait -PassThru -WindowStyle Hidden
    if ($Proc.ExitCode -ne 0) { throw "Chrome screenshot export failed with exit code $($Proc.ExitCode)." }
    if (!(Test-Path $TempPng)) { throw "Chrome did not create screenshot: $TempPng" }

    Copy-Item -Path $TempPng -Destination $OutputPng -Force

    # Create the PDF from the final PNG so the PDF matches the screenshot exactly.
    # This avoids Chrome print-to-PDF scaling/compression differences.
    $Python = Get-Command python -ErrorAction SilentlyContinue
    if (!$Python) { $Python = Get-Command py -ErrorAction SilentlyContinue }
    if (!$Python) { throw "Python was not found. Install Python or add it to PATH." }

    $PngToPdfCode = @'
from pathlib import Path
from PIL import Image
import sys

src = Path(sys.argv[1])
out = Path(sys.argv[2])
dpi = int(sys.argv[3])

img = Image.open(src)
if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
    rgba = img.convert("RGBA")
    bg = Image.new("RGB", rgba.size, (255, 255, 255))
    bg.paste(rgba, mask=rgba.getchannel("A"))
    img = bg
else:
    img = img.convert("RGB")

img.save(out, "PDF", resolution=float(dpi))
'@

    $TempPython = Join-Path $env:TEMP "png_to_pdf_$TempId.py"
    Set-Content -Path $TempPython -Value $PngToPdfCode -Encoding UTF8
    & $Python.Source $TempPython $OutputPng $OutputPdf $PdfResolutionDpi
    if ($LASTEXITCODE -ne 0) { throw "PNG to PDF conversion failed." }
    if (!(Test-Path $OutputPdf)) { throw "PDF was not created: $OutputPdf" }

    $Bytes = [System.IO.File]::ReadAllBytes($OutputPng)
    $Base64 = [Convert]::ToBase64String($Bytes)
    $Svg = @"
<svg xmlns="http://www.w3.org/2000/svg" width="1588" height="2246" viewBox="0 0 1588 2246">
  <image href="data:image/png;base64,$Base64" width="1588" height="2246"/>
</svg>
"@
    Set-Content -Path $OutputSvg -Value $Svg -Encoding UTF8

    Write-Host "Exported PNG: $OutputPng"
    Write-Host "Exported SVG: $OutputSvg"
    Write-Host "Exported PDF: $OutputPdf"
    Write-Host "Scale: $ScaleText | Window: ${WindowWidth}x$WindowHeight | Device scale: $DeviceScaleFactor | PDF DPI: $PdfResolutionDpi"
}
finally {
    Remove-Item $TempHtml -Force -ErrorAction SilentlyContinue
    Remove-Item $TempPng -Force -ErrorAction SilentlyContinue
    Remove-Item $TempPython -Force -ErrorAction SilentlyContinue
    Remove-Item $UserDataDir -Recurse -Force -ErrorAction SilentlyContinue
}
