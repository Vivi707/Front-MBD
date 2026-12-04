# MiBDF — FrontEnd
Entrega 2 del Proyecto de curso - Tecnológico de Costa Rica - Carlos Arias Rodríguez - Stephanie Villegas Chaves 2024124204

## Ejecutar en Windows
1. Mantener Spring Boot ejecutándose en `http://localhost:8080`.
2. Abrir la carpeta que contiene `index.html` en Visual Studio Code y usar Live Server en puerto 5500 (si está instalado), o usar PowerShell y `py -m http.server 5500 --bind 127.0.0.1` si Python está instalado. Abrir `http://localhost:5500` o `http://127.0.0.1:5500`.
3. Introducir las credenciales de práctica de PostgreSQL. No abrir index.html directamente desde el explorador: CORS del BackEnd admite exclusivamente los dos orígenes anteriores.

No requiere npm ni compilación. No publicar en un servidor público sin adaptar seguridad y HTTPS.

## Estructura
- `index.html`: estructura y formularios de acceso.
- `css/styles.css`: diseño responsive pastel.
- `js/api.js`: fetch, JSON, HTTP Basic y manejo de errores.
- `js/app.js`: navegación, formularios, selección de referencias y reportes.
- `servidor.ps1`: servidor HTTP estático local alternativo sin Python ni VS Code; ejecutar desde PowerShell con `powershell -NoProfile -ExecutionPolicy Bypass -File .\servidor.ps1`.



El catalogo separa registros propios de referencias externas. Un registro propio con `colaboracion: true` se etiqueta Colaboración. La pantalla Proyectos conserva solo proyectos propios; los proyectos ajenos aparecen en el selector de Sesiones como referencias externas. No se agrega un sistema de invitaciones ni se restringe el acceso anterior.
