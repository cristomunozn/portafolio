# Portafolio · Cristóbal Muñoz Neira

Mi portafolio personal como Ingeniero en Informática y desarrollador web y de datos.

**Sitio en vivo:** https://cristomunozn.github.io/portafolio/

## Proyectos destacados

| Proyecto | Stack | Demo |
|---|---|---|
| [Finanz App](https://github.com/cristomunozn/finanz-app): finanzas personales | TypeScript, React Native, Node.js, PostgreSQL, Docker | [Ver demo](https://cristomunozn.github.io/finanz-app/) |
| [CorteYa](https://github.com/cristomunozn/corteya): reservas para barbería | Java, Spring Boot, React, PostgreSQL, Docker | [Ver demo](https://cristomunozn.github.io/corteya/) |
| [Duelo Austral](https://github.com/cristomunozn/duelo-austral): juego de cartas | Godot 4, GDScript, Android | [Jugar](https://cristomunozn.github.io/duelo-austral/) |

## Sobre el sitio

Hecho con **HTML, CSS y JavaScript puro**, sin frameworks ni paso de compilación.

- **Contenido separado de la presentación:** todo el texto (proyectos, habilidades, experiencia, contacto) vive en `js/data.js`, y `js/main.js` arma la página a partir de esos datos.
- **Tema claro y oscuro:** respeta la preferencia del sistema, guarda la elección y la aplica antes de pintar para que la página no parpadee.
- **Accesible:** HTML semántico, enlace para saltar al contenido, navegación por teclado y animaciones que se desactivan con `prefers-reduced-motion`.
- **Responsive:** diseño con CSS Grid y `clamp()` que se adapta del celular al escritorio.
- **SEO:** metadatos y Open Graph para buscadores y para la vista previa al compartir el enlace.
- **Formulario de contacto:** envía con Formspree o, si no está configurado, abre el correo del visitante.

## Estructura

```
index.html        Estructura de la página y metadatos
css/styles.css    Estilos y paleta (variables CSS para tema claro y oscuro)
js/data.js        Contenido del portafolio
js/main.js        Renderizado, tema, menú móvil, animaciones y formulario
assets/           Foto, CV, favicon y capturas de los proyectos
```

## Ejecutar en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

Se publica automáticamente con GitHub Pages desde la rama `main`.

## Contacto

[LinkedIn](https://www.linkedin.com/in/cristobal-muñoz-04366a32a) · [GitHub](https://github.com/cristomunozn) · cristo.munozn@gmail.com
