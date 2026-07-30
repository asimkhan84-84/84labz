Add-Type -AssemblyName System.Drawing

$publicDir = Join-Path $PSScriptRoot '..\public'
$sourcePath = Join-Path $publicDir 'eighty4labs-logo.png'

Add-Type -ReferencedAssemblies 'System.Drawing.dll' -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;

public static class Eighty4LogoColorizer
{
    private static Color Shade(Color source, Color target, bool preserveDetail)
    {
        if (source.A < 8) return Color.Transparent;
        double luminance = (0.2126 * source.R + 0.7152 * source.G + 0.0722 * source.B) / 255.0;
        double multiplier = preserveDetail ? 0.72 + (luminance * 0.42) : 1.0;
        return Color.FromArgb(
            source.A,
            Math.Min(255, (int)(target.R * multiplier)),
            Math.Min(255, (int)(target.G * multiplier)),
            Math.Min(255, (int)(target.B * multiplier))
        );
    }

    public static void Create(string sourcePath, string destinationPath, string mode)
    {
        using (Bitmap source = new Bitmap(sourcePath))
        using (Bitmap output = new Bitmap(source.Width, source.Height, PixelFormat.Format32bppArgb))
        {
            Color blue = ColorTranslator.FromHtml("#356AE6");
            Color navy = ColorTranslator.FromHtml("#14213D");
            Color teal = ColorTranslator.FromHtml("#26A69A");
            Color white = Color.White;

            for (int y = 0; y < source.Height; y++)
            {
                for (int x = 0; x < source.Width; x++)
                {
                    Color pixel = source.GetPixel(x, y);
                    if (pixel.A < 8)
                    {
                        output.SetPixel(x, y, Color.Transparent);
                        continue;
                    }

                    Color result;
                    if (mode == "white") result = Color.FromArgb(pixel.A, white);
                    else if (mode == "navy") result = Shade(pixel, navy, true);
                    else if (mode == "blue") result = Shade(pixel, blue, true);
                    else
                    {
                        bool warmMetal = pixel.R > pixel.B * 1.28 && pixel.G > pixel.B * 1.12;
                        result = Shade(pixel, warmMetal ? blue : navy, true);
                    }
                    output.SetPixel(x, y, result);
                }
            }
            output.Save(destinationPath, ImageFormat.Png);
        }
    }
}
'@

[Eighty4LogoColorizer]::Create($sourcePath, (Join-Path $publicDir 'logo-symbol-primary.png'), 'primary')
[Eighty4LogoColorizer]::Create($sourcePath, (Join-Path $publicDir 'logo-symbol-blue.png'), 'blue')
[Eighty4LogoColorizer]::Create($sourcePath, (Join-Path $publicDir 'logo-symbol-navy.png'), 'navy')
[Eighty4LogoColorizer]::Create($sourcePath, (Join-Path $publicDir 'logo-symbol-white.png'), 'white')

function New-SymbolSvg {
  param([string]$PngName, [string]$SvgName)
  $pngPath = Join-Path $publicDir $PngName
  $base64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($pngPath))
  $svg = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1254 1254" role="img" aria-label="Eighty4Labs symbol">
  <image width="1254" height="1254" href="data:image/png;base64,$base64"/>
</svg>
"@
  [IO.File]::WriteAllText((Join-Path $publicDir $SvgName), $svg)
}

function New-LogoSvg {
  param([string]$PngName, [string]$SvgName, [string]$TextColor)
  $pngPath = Join-Path $publicDir $PngName
  $base64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($pngPath))
  $svg = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1540 360" role="img" aria-label="Eighty4Labs">
  <image x="0" y="0" width="360" height="360" href="data:image/png;base64,$base64"/>
  <text x="406" y="232" fill="$TextColor" font-family="Manrope, Arial, sans-serif" font-size="156" font-weight="700" letter-spacing="-7">Eighty4<tspan font-weight="500" letter-spacing="-5">Labs</tspan></text>
</svg>
"@
  [IO.File]::WriteAllText((Join-Path $publicDir $SvgName), $svg)
}

New-SymbolSvg 'logo-symbol-primary.png' 'logo-symbol-primary.svg'
New-SymbolSvg 'logo-symbol-blue.png' 'logo-symbol-blue.svg'
New-SymbolSvg 'logo-symbol-navy.png' 'logo-symbol-navy.svg'
New-SymbolSvg 'logo-symbol-white.png' 'logo-symbol-white.svg'
New-LogoSvg 'logo-symbol-primary.png' 'logo-primary.svg' '#14213D'
New-LogoSvg 'logo-symbol-white.png' 'logo-white.svg' '#FFFFFF'
New-LogoSvg 'logo-symbol-navy.png' 'logo-navy.svg' '#14213D'
