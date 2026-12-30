# web-isiac

Maquetas del sitio corporativo de ISIAC (Laboratorio de soluciones TI, Chillan).

## Estructura

```
v1/    sitio estatico completo (esta version)
```

## `v1/`

Sitio estatico de ISIAC con 10 rutas publicas:

| URL | Archivo |
| --- | --- |
| `/` | `v1/index.html` |
| `/servicios/` | `v1/servicios/index.html` |
| `/servicios/inteligencia-de-negocios/` | `v1/servicios/inteligencia-de-negocios/index.html` |
| `/servicios/aplicaciones-moviles/` | `v1/servicios/aplicaciones-moviles/index.html` |
| `/servicios/desarrollo-de-software/` | `v1/servicios/desarrollo-de-software/index.html` |
| `/servicios/consultoria/` | `v1/servicios/consultoria/index.html` |
| `/productos/` | `v1/productos/index.html` |
| `/nosotros/` | `v1/nosotros/index.html` |
| `/contacto/` | `v1/contacto/index.html` |
| `/404.html` | `v1/404.html` |

### Verla

Las rutas HTML y CSS son relativas, asi que funciona con doble clic:

- abrir `v1/index.html`, o
- servir la carpeta:

```powershell
python -m http.server 8000
```

y abrir `http://localhost:8000/v1/`.

### Publicacion

Sitio estatico: basta con servir la carpeta `v1/`. En Apache o LiteSpeed, `v1/.htaccess` ya
define la pagina 404, la cache (assets 1 ano `immutable`, HTML `no-cache`) y la compresion.

### Notas

- El formulario de contacto es una demostracion: **no envia datos**.
- `canonical`, Open Graph y JSON-LD apuntan a `https://isiac.cl/`.
- Tipografias autoalojadas en `v1/assets/fonts/` (Source Serif 4 y Source Sans 3).
- Imagenes en AVIF/WebP con `width`, `height` y `alt`.

## Documento de diseno

El detalle del sistema visual (paleta, tipografia, componentes, procedencia de imagenes y
revision de patrones de diseno generado por IA) queda en [`v1/DESIGN.md`](v1/DESIGN.md).
