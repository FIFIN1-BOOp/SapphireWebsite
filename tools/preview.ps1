# Local preview of the website (the site/ folder) at http://localhost:8080/ (stop with Ctrl+C).
# A tiny static file server, only reachable from this PC. Nothing is installed.
param([int]$Port = 8080)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\site')).Path
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8';
            '.png'='image/png'; '.webp'='image/webp'; '.ico'='image/x-icon'; '.svg'='image/svg+xml'; '.woff2'='font/woff2'; '.txt'='text/plain; charset=utf-8' }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Previewing $root at http://localhost:$Port/  (Ctrl+C to stop)"
try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if ($path -eq '' -or $path.EndsWith('/')) { $path += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path))
    # A folder without its trailing slash (like /news): send the browser to /news/ so it gets the folder's index.html
    if (-not $path.EndsWith('index.html') -and (Test-Path $file -PathType Container)) {
      $ctx.Response.StatusCode = 301; $ctx.Response.RedirectLocation = '/' + $path.TrimEnd('/') + '/'; $ctx.Response.Close(); continue
    }
    $status = 200
    # Serve only files inside the site folder, and never hidden files such as .git
    if (-not $file.StartsWith($root + [IO.Path]::DirectorySeparatorChar) -or $path -match '(^|/)\.' -or -not (Test-Path $file -PathType Leaf)) {
      $file = Join-Path $root '404.html'; $status = 404
    }
    $bytes = [IO.File]::ReadAllBytes($file)
    $ext = [IO.Path]::GetExtension($file).ToLowerInvariant()
    $ctx.Response.StatusCode = $status
    $ctx.Response.ContentType = $(if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' })
    $ctx.Response.ContentLength64 = $bytes.Length
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $ctx.Response.Close()
    Write-Host "$status /$path"
  }
} finally { $listener.Stop() }
