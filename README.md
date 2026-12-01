# Portafolio · Leidy Miriam Morayta Pérez

Sitio estático (HTML + CSS + JS), sin dependencias ni `node_modules`. Estilo gótico futurista con la paleta *Bulgarian Gothic*.

## Estructura

| Archivo | Para qué sirve |
|---|---|
| `data.js` | **Todo el contenido** (proyectos, skills, eventos, contacto). Aquí editas. |
| `index.html` | Estructura de la página |
| `styles.css` | Diseño, colores (variables al inicio) y animaciones |
| `main.js` | Pinta el contenido de `data.js` y las animaciones |
| `assets/` | Capturas de proyectos, foto y CV |

## Ver en local

```powershell
python -m http.server 5173
```

Abre http://127.0.0.1:5173

## Pendientes para completar

- [ ] **LinkedIn**: ahora apunta a una búsqueda. Pon tu URL real (`linkedin.com/in/...`) en `links` de `data.js`.
- [ ] **GitHub personal**: se asumió `github.com/LeidyMorayta`. Confírmalo.
- [ ] Foto personal: reemplaza el espacio "TU FOTO" en `index.html` (sección Sobre mí).
- [ ] CV en PDF: guárdalo en `assets/` y en `data.js` pon `cv: "assets/CV_Leidy_Morayta.pdf"`.
- [ ] Revisar los niveles de `languages` (1 a 10).
- [ ] Tu rol en Neek' y GeoTrack, y el link de GeoTrack si lo hay.

## Descargas de BochiX

`assets/downloads/` contiene `BochiX.apk` (~40 MB) y `BochiX-Windows.zip` (~20 MB). Pesan, pero caben en GitHub (límite 100 MB por archivo). Si algún día quieres aligerar el repositorio, súbelos como *Releases* de GitHub y cambia las URLs en `downloads` de `data.js`.

## Ventanas de Oncolab y Neek'

Son capturas dentro de un marco de navegador; al hacer clic abren el sitio real. (Oncolab bloquea incrustarse en iframes, y Neek' en Render tarda en despertar, por eso se usan capturas.) Para actualizarlas, reemplaza `assets/oncolab.png` y `assets/neek.png`.

## Publicar en Vercel

1. Sube la carpeta a un repositorio de GitHub.
2. En vercel.com → **Add New → Project** → importa el repositorio.
3. *Framework Preset*: **Other**. Sin comando de build. Deploy.

Cada `git push` vuelve a publicar el sitio.
