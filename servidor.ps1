# Servidor estatico local de demostracion. No requiere permisos de administrador.
$ErrorActionPreference = 'Stop'
$raiz = $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:5500/')
try {
    $listener.Start()
    Write-Host 'MiBDF FrontEnd: http://localhost:5500/ (Ctrl+C para detener)' -ForegroundColor Green
    $archivos = @{'/'='index.html';'/index.html'='index.html';'/css/styles.css'='css/styles.css';'/js/api.js'='js/api.js';'/js/app.js'='js/app.js'}
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        try {
            $ruta = $ctx.Request.Url.AbsolutePath
            if ($ctx.Request.HttpMethod -ne 'GET' -or -not $archivos.ContainsKey($ruta)) { $ctx.Response.StatusCode=404; continue }
            $archivo = Join-Path $raiz $archivos[$ruta]
            $ext = [IO.Path]::GetExtension($archivo)
            $mime = @{'.html'='text/html; charset=utf-8';'.css'='text/css; charset=utf-8';'.js'='application/javascript; charset=utf-8'}
            $bytes=[IO.File]::ReadAllBytes($archivo)
            $ctx.Response.ContentType=$mime[$ext]
            $ctx.Response.ContentLength64=$bytes.Length
            $ctx.Response.OutputStream.Write($bytes,0,$bytes.Length)
        } finally { $ctx.Response.Close() }
    }
} finally { $listener.Close() }
