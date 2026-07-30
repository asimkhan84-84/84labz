param(
  [Parameter(Mandatory = $true)][string]$InputPath,
  [Parameter(Mandatory = $true)][string]$OutputPath
)

Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'
Add-Type -ReferencedAssemblies 'System.Drawing' -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class ChromaKey {
  public static void Remove(string inputPath, string outputPath) {
    using (var source = new Bitmap(inputPath))
    using (var output = new Bitmap(source.Width, source.Height, PixelFormat.Format32bppArgb)) {
      var rect = new Rectangle(0, 0, source.Width, source.Height);
      var sourceData = source.LockBits(rect, ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
      var outputData = output.LockBits(rect, ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
      var bytes = Math.Abs(sourceData.Stride) * source.Height;
      var sourcePixels = new byte[bytes];
      var outputPixels = new byte[bytes];
      Marshal.Copy(sourceData.Scan0, sourcePixels, 0, bytes);

      for (var y = 0; y < source.Height; y++) {
        for (var x = 0; x < source.Width; x++) {
          var i = y * sourceData.Stride + x * 4;
          var b = sourcePixels[i];
          var g = sourcePixels[i + 1];
          var r = sourcePixels[i + 2];
          var maxRedBlue = Math.Max(r, b);
          var dominance = g - maxRedBlue;
          var chromaScore = g - (maxRedBlue * 1.08 + 2);

          double alpha;
          if (g > 8 && g > maxRedBlue * 1.35 + 4) alpha = 0;
          else if (g > 8 && chromaScore > 0) alpha = 1.0 - Math.Min(1.0, chromaScore / Math.Max(4.0, g * 0.22));
          else if (dominance >= 150 && g >= 180) alpha = 0;
          else alpha = 1.0;

          var correctedGreen = alpha < 1.0 ? Math.Min(g, Math.Max(r, b) + 6) : g;
          outputPixels[i] = b;
          outputPixels[i + 1] = (byte)correctedGreen;
          outputPixels[i + 2] = r;
          outputPixels[i + 3] = (byte)Math.Round(alpha * 255);
        }
      }

      Marshal.Copy(outputPixels, 0, outputData.Scan0, bytes);
      source.UnlockBits(sourceData);
      output.UnlockBits(outputData);
      output.Save(outputPath, ImageFormat.Png);
    }
  }
}
'@

$resolvedInput = (Resolve-Path -LiteralPath $InputPath).Path
$resolvedOutput = [System.IO.Path]::GetFullPath((Join-Path (Get-Location) $OutputPath))
[System.IO.Directory]::CreateDirectory([System.IO.Path]::GetDirectoryName($resolvedOutput)) | Out-Null
[ChromaKey]::Remove($resolvedInput, $resolvedOutput)
