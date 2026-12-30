# web-isiac

Sitio corporativo estatico de ISIAC (Laboratorio de soluciones TI, Chillan).

## Rutas

| URL | Archivo |
| --- | --- |
| `/` | `index.html` |
| `/servicios/` | `servicios/index.html` |
| `/servicios/inteligencia-de-negocios/` | `servicios/inteligencia-de-negocios/index.html` |
| `/servicios/aplicaciones-moviles/` | `servicios/aplicaciones-moviles/index.html` |
| `/servicios/desarrollo-de-software/` | `servicios/desarrollo-de-software/index.html` |
| `/servicios/consultoria/` | `servicios/consultoria/index.html` |
| `/productos/` | `productos/index.html` |
| `/nosotros/` | `nosotros/index.html` |
| `/contacto/` | `contacto/index.html` |
| `/404.html` | `404.html` |

## Desarrollo local

```powershell
python -m http.server 8000
```

y abrir `http://localhost:8000/`. Las rutas son relativas, asi que tambien funciona abrir
`index.html` con doble clic.

## Publicacion

Sitio estatico: basta con servir la raiz del repositorio. En Apache o LiteSpeed, `.htaccess`
ya define la pagina 404, la cache (assets 1 ano `immutable`, HTML `no-cache`) y la compresion.

## Notas

- El formulario de contacto es una demostracion: **no envia datos**.
- `canonical`, Open Graph y JSON-LD apuntan a `https://isiac.cl/`.
- Tipografias autoalojadas en `assets/fonts/` (Source Serif 4 y Source Sans 3).
