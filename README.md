# Mi portafolio

Portafolio personal hecho con **HTML, CSS y JavaScript puro**. No necesita instalar nada ni compilar.

## Estructura

```
index.html            → estructura de la página + SEO (título, descripción, imagen al compartir)
css/styles.css        → estilos (colores en las variables de :root)
js/data.js            → TODO el contenido: nombre, proyectos, habilidades, experiencia, contacto
js/main.js            → arma la página a partir de data.js (normalmente no se toca)
assets/
  avatar.svg          → foto de ejemplo (cámbiala por la tuya)
  favicon.svg         → ícono de la pestaña
  proyectos/          → capturas o GIF de tus proyectos
  cv.pdf              → tu CV (agrégalo, el botón "Descargar CV" apunta aquí)
  og-image.png        → imagen al compartir el enlace (agrégala, 1200x630)
```

## Cómo personalizarlo

1. **Contenido**: edita `js/data.js`. Está comentado sección por sección.
2. **Foto**: guarda tu foto como `assets/foto.jpg` (cuadrada) y cambia `foto: "assets/foto.jpg"` en `data.js`.
3. **Proyectos**: pon una captura de cada uno en `assets/proyectos/` (ej. `reservaya.png`, 1280x800) y actualiza `imagen` en `data.js`. Deja entre 3 y 6.
4. **CV**: copia tu CV a `assets/cv.pdf`.
5. **SEO**: en `index.html`, dentro de `<head>`, cambia "Tu Nombre", la descripción y `https://tunombre.dev/` por tu dominio real.
6. **Imagen para redes**: crea una imagen de 1200x630 (en Figma o Canva) con tu nombre y rol, y guárdala como `assets/og-image.png`.
7. **Colores**: cambia `--acento` en `css/styles.css` (busca paletas en coolors.co).
8. **Formulario (opcional)**: crea un formulario gratis en [formspree.io](https://formspree.io) y pega su ID en `contacto.formspreeId`. Sin ID, el formulario abre el correo del visitante.

## Verlo en tu computador

Abre `index.html` con doble clic, o sirve la carpeta:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Publicarlo gratis

**Opción A: GitHub Pages**
1. Crea un repositorio en GitHub (ej. `portafolio` o `tu-usuario.github.io`) y sube esta carpeta.
2. En el repo: *Settings → Pages → Source: Deploy from a branch → main / (root)*.
3. Quedará en `https://tu-usuario.github.io/portafolio/`.

**Opción B: Vercel o Netlify** (se actualiza solo con cada `git push`)
1. Sube la carpeta a GitHub.
2. Entra a vercel.com o netlify.com con tu cuenta de GitHub → *New Project* → elige el repo.
3. No hay comando de build: deja todo por defecto y publica.

**Dominio propio**: compra `tunombre.dev` o `tunombre.cl` (en NIC Chile) y conéctalo desde el panel de Vercel/Netlify (*Domains*).

## Lista antes de compartirlo

- [ ] Reemplacé todos los textos de ejemplo ("Tu Nombre", "tu-usuario", proyectos de ejemplo)
- [ ] Cada proyecto tiene captura, demo funcionando y repo con un buen README
- [ ] Lo probé en el celular
- [ ] Revisé el puntaje en Lighthouse (Chrome → F12 → Lighthouse)
- [ ] Puse el enlace en mi CV, LinkedIn (sección *Destacados*) y README de perfil de GitHub
