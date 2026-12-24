param(
  [int]$Port = 5500
)

$root = $PSScriptRoot
$prefix = "http://localhost:$Port/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)

try {
  $listener.Start()
} catch {
  Write-Host "Failed to start server on port $Port" -ForegroundColor Red
  Write-Host $_.Exception.Message
  Read-Host "Press Enter"
  exit 1
}

Write-Host "CEF interface: $prefix" -ForegroundColor Green
Write-Host "Folder: $root"
Write-Host "CDN proxy: enabled"
Write-Host "Close this window to stop the server."

Start-Process $prefix

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".gif"  = "image/gif"
  ".woff" = "font/woff"
  ".woff2"= "font/woff2"
  ".ttf"  = "font/ttf"
  ".ogg"  = "audio/ogg"
  ".mp3"  = "audio/mpeg"
  ".txt"  = "text/plain; charset=utf-8"
}

function Get-CdnResponse {
  param([string]$RelPath)

  if (-not $RelPath.StartsWith("cdn/")) {
    return $null
  }

  $remainder = $RelPath.Substring(4)
  $slashIdx = $remainder.IndexOf("/")
  if ($slashIdx -lt 0) {
    return $null
  }

  $cdnPath = $remainder.Substring($slashIdx)
  $url = "https://cdn.majestic-files.com$cdnPath"

  try {
    $request = [System.Net.HttpWebRequest]::Create($url)
    $request.Method = "GET"
    $request.UserAgent = "CEF-Export/1.0"
    $request.Timeout = 20000
    $response = $request.GetResponse()
    $stream = $response.GetResponseStream()
    $memory = New-Object System.IO.MemoryStream
    $stream.CopyTo($memory)
    $bytes = $memory.ToArray()
    $stream.Close()
    $response.Close()

    $contentType = $response.ContentType
    if ([string]::IsNullOrWhiteSpace($contentType)) {
      $ext = [System.IO.Path]::GetExtension($cdnPath).ToLowerInvariant()
      if ($mime.ContainsKey($ext)) {
        $contentType = $mime[$ext]
      }
    }

    return @{
      StatusCode = 200
      ContentType = $contentType
      Bytes = $bytes
    }
  } catch {
    return $null
  }
}

while ($listener.IsListening) {
  $context = $listener.GetContext()
  $request = $context.Request
  $response = $context.Response

  $rel = [Uri]::UnescapeDataString($request.Url.LocalPath).TrimStart("/")
  if ([string]::IsNullOrWhiteSpace($rel)) {
    $rel = "index.html"
  }

  $response.Headers.Add("Access-Control-Allow-Origin", "*")

  $cdnResult = Get-CdnResponse -RelPath $rel
  if ($cdnResult) {
    if ($cdnResult.ContentType) {
      $response.ContentType = $cdnResult.ContentType
    }
    $response.StatusCode = $cdnResult.StatusCode
    $response.ContentLength64 = $cdnResult.Bytes.Length
    $response.OutputStream.Write($cdnResult.Bytes, 0, $cdnResult.Bytes.Length)
    $response.Close()
    continue
  }

  $full = Join-Path $root $rel
  $full = [System.IO.Path]::GetFullPath($full)
  $rootFull = [System.IO.Path]::GetFullPath($root)

  if (-not $full.StartsWith($rootFull, [StringComparison]::OrdinalIgnoreCase)) {
    $response.StatusCode = 403
    $response.Close()
    continue
  }

  if (Test-Path $full -PathType Leaf) {
    $ext = [System.IO.Path]::GetExtension($full).ToLowerInvariant()
    $type = $mime[$ext]
    if ($type) {
      $response.ContentType = $type
    }
    $bytes = [System.IO.File]::ReadAllBytes($full)
    $response.ContentLength64 = $bytes.Length
    $response.OutputStream.Write($bytes, 0, $bytes.Length)
  } else {
    $response.StatusCode = 404
  }

  $response.Close()
}
