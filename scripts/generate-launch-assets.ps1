Add-Type -AssemblyName System.Drawing

$publicDir = Join-Path $PSScriptRoot '..\public'
New-Item -ItemType Directory -Force -Path $publicDir | Out-Null

$canvas = [System.Drawing.ColorTranslator]::FromHtml('#F7F9FC')
$surface = [System.Drawing.ColorTranslator]::FromHtml('#FFFFFF')
$softBlue = [System.Drawing.ColorTranslator]::FromHtml('#EEF4FF')
$navy = [System.Drawing.ColorTranslator]::FromHtml('#14213D')
$muted = [System.Drawing.ColorTranslator]::FromHtml('#5F6B7A')
$blue = [System.Drawing.ColorTranslator]::FromHtml('#356AE6')
$teal = [System.Drawing.ColorTranslator]::FromHtml('#26A69A')
$border = [System.Drawing.ColorTranslator]::FromHtml('#DCE3EC')
$logoMasterPath = Join-Path $publicDir 'logo-symbol-primary.png'

function Draw-LogoMark {
  param($Graphics, [float]$X, [float]$Y, [float]$Size)
  $logo = [System.Drawing.Image]::FromFile($logoMasterPath)
  $previousMode = $Graphics.InterpolationMode
  $Graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $Graphics.DrawImage($logo, $X, $Y, $Size, $Size)
  $Graphics.InterpolationMode = $previousMode
  $logo.Dispose()
}

function New-IconPng {
  param([int]$Size, [string]$Name)
  $bitmap = New-Object System.Drawing.Bitmap($Size, $Size)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.Clear($softBlue)
  $padding = [Math]::Max(1, [Math]::Round($Size * 0.13))
  Draw-LogoMark $graphics $padding $padding ($Size - ($padding * 2))
  $bitmap.Save((Join-Path $publicDir $Name), [System.Drawing.Imaging.ImageFormat]::Png)
  $graphics.Dispose()
  $bitmap.Dispose()
}

function New-OgImage {
  param([string]$Name, [string]$Eyebrow, [string]$Line1, [string]$Line2)
  $bitmap = New-Object System.Drawing.Bitmap(1200, 630)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $graphics.Clear($canvas)

  $borderPen = New-Object System.Drawing.Pen($border, 1)
  $linePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(135, $teal), 2)
  $nodeBrush = New-Object System.Drawing.SolidBrush($surface)
  $nodePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, $blue), 2)
  $graphics.DrawRectangle($borderPen, 28, 28, 1143, 573)

  Draw-LogoMark $graphics 68 60 60
  $brandFont = New-Object System.Drawing.Font('Arial', 26, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $brandBrush = New-Object System.Drawing.SolidBrush($navy)
  $graphics.DrawString('Eighty4Labs', $brandFont, $brandBrush, 138, 76)

  $eyebrowFont = New-Object System.Drawing.Font('Arial', 14, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $eyebrowBrush = New-Object System.Drawing.SolidBrush($blue)
  $graphics.DrawString($Eyebrow.ToUpperInvariant(), $eyebrowFont, $eyebrowBrush, 72, 192)

  $titleFont = New-Object System.Drawing.Font('Arial', 55, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $titleBrush = New-Object System.Drawing.SolidBrush($navy)
  $blueBrush = New-Object System.Drawing.SolidBrush($blue)
  $graphics.DrawString($Line1, $titleFont, $titleBrush, 68, 238)
  $graphics.DrawString($Line2, $titleFont, $blueBrush, 68, 310)

  $subFont = New-Object System.Drawing.Font('Arial', 18, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $subBrush = New-Object System.Drawing.SolidBrush($muted)
  $graphics.DrawString('AI Employees. Human-defined authority. Trusted Digital Workforces.', $subFont, $subBrush, 72, 414)

  $centerX = 930
  $centerY = 315
  $graphics.DrawEllipse($nodePen, $centerX - 68, $centerY - 68, 136, 136)
  $graphics.FillEllipse((New-Object System.Drawing.SolidBrush($softBlue)), $centerX - 56, $centerY - 56, 112, 112)
  $engineFont = New-Object System.Drawing.Font('Arial', 15, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $engineFormat = New-Object System.Drawing.StringFormat
  $engineFormat.Alignment = [System.Drawing.StringAlignment]::Center
  $engineFormat.LineAlignment = [System.Drawing.StringAlignment]::Center
  $engineRect = New-Object System.Drawing.RectangleF(([float]($centerX - 55)), ([float]($centerY - 55)), 110, 110)
  $graphics.DrawString("AI Employee`nEngine", $engineFont, $brandBrush, $engineRect, $engineFormat)

  $nodes = @(@(800, 170), @(1055, 178), @(790, 448), @(1068, 440), @(1120, 308))
  foreach ($node in $nodes) {
    $graphics.DrawLine($linePen, $centerX, $centerY, $node[0], $node[1])
    $graphics.FillEllipse($nodeBrush, $node[0] - 18, $node[1] - 18, 36, 36)
    $graphics.DrawEllipse($nodePen, $node[0] - 18, $node[1] - 18, 36, 36)
  }

  $bitmap.Save((Join-Path $publicDir $Name), [System.Drawing.Imaging.ImageFormat]::Png)
  $engineFormat.Dispose()
  $engineFont.Dispose()
  $subBrush.Dispose()
  $subFont.Dispose()
  $blueBrush.Dispose()
  $titleBrush.Dispose()
  $titleFont.Dispose()
  $eyebrowBrush.Dispose()
  $eyebrowFont.Dispose()
  $brandBrush.Dispose()
  $brandFont.Dispose()
  $nodePen.Dispose()
  $nodeBrush.Dispose()
  $linePen.Dispose()
  $borderPen.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}

New-IconPng 16 'favicon-16x16.png'
New-IconPng 32 'favicon-32x32.png'
New-IconPng 180 'apple-touch-icon.png'
New-IconPng 192 'android-chrome-192x192.png'
New-IconPng 512 'android-chrome-512x512.png'

$faviconBitmap = [System.Drawing.Bitmap]::FromFile((Join-Path $publicDir 'favicon-32x32.png'))
$faviconIcon = [System.Drawing.Icon]::FromHandle($faviconBitmap.GetHicon())
$faviconStream = [System.IO.File]::Create((Join-Path $publicDir 'favicon.ico'))
$faviconIcon.Save($faviconStream)
$faviconStream.Dispose()
$faviconIcon.Dispose()
$faviconBitmap.Dispose()

New-OgImage 'og-home.png' 'Human-AI Collaboration' 'Building the Digital Workforce' 'of Tomorrow'
New-OgImage 'og-platform.png' 'AI Employee Engine' 'The intelligence layer behind' 'Digital Workforces'
New-OgImage 'og-about.png' 'About Eighty4Labs' 'Building AI that understands' 'how organizations work'
New-OgImage 'og-contact.png' 'Contact Eighty4Labs' "Let's explore the future" 'of work together'
