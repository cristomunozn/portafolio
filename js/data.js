/* ==========================================================================
   CONTENIDO DEL PORTAFOLIO
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar el contenido.
   Reemplaza todo lo que dice "Tu Nombre", "tu-usuario", etc. con tus datos.
   (El título y la descripción para buscadores/redes están en index.html,
   dentro de <head>.)
   ========================================================================== */

const PORTAFOLIO = {
  // ---------- INICIO (hero) ----------
  nombre: "Cristóbal",
  rol: "Desarrollador, Ingeniero en Informatica",
  ubicacion: "Santiago, Chile · Disponible remoto",
  foto: "assets/avatar.svg",          // Reemplaza por assets/foto.jpg (cuadrada, ~600x600)
  cv: "assets/cv.pdf",                // Pon tu CV en esa ruta con ese nombre
  disponible: true,                   // true = muestra "Disponible para trabajar"

  // ---------- SOBRE MÍ (3 o 4 líneas) ----------
  sobreMi: [
    "Soy desarrollador web enfocado en crear aplicaciones rápidas, accesibles y fáciles de usar. Me gusta convertir problemas reales en productos simples.",
    "Lo que más me motiva es aprender tecnologías nuevas y ver cómo lo que construyo le sirve a otras personas.",
  ],
  buscando: "Busco mi primer rol (o siguiente desafío) como desarrollador Full Stack o Frontend, en un equipo donde pueda aportar y seguir creciendo.",

  // ---------- CONTACTO ----------
  contacto: {
    email: "tucorreo@ejemplo.com",
    linkedin: "https://www.linkedin.com/in/tu-usuario",
    github: "https://github.com/tu-usuario",
    // Opcional: crea un formulario gratis en https://formspree.io y pega aquí su ID
    // (la parte final de la URL, ej: "xyzabcd"). Si lo dejas vacío, el formulario
    // abrirá el programa de correo del visitante.
    formspreeId: "",
  },

  // ---------- PROYECTOS (lo más importante: de 3 a 6) ----------
  // Estos son EJEMPLOS: reemplázalos por tus proyectos reales.
  // imagen: captura o GIF en assets/proyectos/ (proporción ~16:10, ej. 1280x800)
  proyectos: [
    {
      titulo: "ReservaYa · App de reservas",
      imagen: "assets/proyectos/placeholder.svg",
      problema:
        "Pequeños negocios (peluquerías, consultas) gestionaban sus horas por WhatsApp y se les cruzaban. La app permite a los clientes reservar online y al negocio ver su agenda del día.",
      tecnologias: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
      aprendizaje:
        "Resolví el problema de reservas duplicadas usando transacciones en la base de datos y aprendí a manejar zonas horarias correctamente.",
      demo: "https://tu-demo.vercel.app",
      repo: "https://github.com/tu-usuario/reservaya",
    },
    {
      titulo: "Clima & Calidad del Aire · Dashboard",
      imagen: "assets/proyectos/placeholder.svg",
      problema:
        "Dashboard que consume una API pública para mostrar clima y calidad del aire por comuna, con gráficos históricos y alertas.",
      tecnologias: ["JavaScript", "Chart.js", "API REST", "CSS"],
      aprendizaje:
        "Implementé caché en el navegador para no exceder el límite de peticiones de la API y mejoré el tiempo de carga a menos de 1 segundo.",
      demo: "https://tu-demo.netlify.app",
      repo: "https://github.com/tu-usuario/dashboard-clima",
    },
    {
      titulo: "TaskFlow · Gestor de tareas",
      imagen: "assets/proyectos/placeholder.svg",
      problema:
        "Gestor de tareas tipo kanban con autenticación, arrastrar y soltar, y sincronización en tiempo real entre dispositivos.",
      tecnologias: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      aprendizaje:
        "Aprendí a manejar estado en tiempo real con WebSockets y a escribir tests para los componentes principales.",
      demo: "",   // si no tiene demo, déjalo vacío y el botón no aparece
      repo: "https://github.com/tu-usuario/taskflow",
    },
  ],

  // ---------- HABILIDADES (agrupadas, sin porcentajes) ----------
  habilidades: [
    { grupo: "Lenguajes", items: ["JavaScript", "TypeScript", "HTML", "CSS", "Python", "SQL"] },
    { grupo: "Frameworks y librerías", items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS"] },
    { grupo: "Bases de datos", items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"] },
    { grupo: "Herramientas", items: ["Git y GitHub", "VS Code", "Figma", "Docker", "Vercel", "Postman"] },
  ],

  // ---------- EXPERIENCIA ----------
  experiencia: [
    {
      cargo: "Desarrollador Web (Práctica)",
      lugar: "Nombre de la Empresa",
      periodo: "Ene 2026 – Mar 2026",
      descripcion:
        "Desarrollé componentes en React para el panel de administración y conecté formularios con la API interna.",
    },
    {
      cargo: "Proyectos freelance",
      lugar: "Independiente",
      periodo: "2025 – Actualidad",
      descripcion: "Sitios web para pequeños negocios locales: diseño, desarrollo y publicación.",
    },
  ],

  // ---------- FORMACIÓN (estudios, cursos, certificaciones) ----------
  formacion: [
    {
      titulo: "Ingeniería en Informática",
      lugar: "Nombre de la Institución",
      periodo: "2022 – 2026",
      descripcion: "",
    },
    {
      titulo: "Bootcamp Desarrollo Full Stack JavaScript",
      lugar: "Nombre del Bootcamp",
      periodo: "2025",
      descripcion: "Programa intensivo de 400 horas.",
    },
    {
      titulo: "Certificación: Responsive Web Design",
      lugar: "freeCodeCamp",
      periodo: "2024",
      descripcion: "",
    },
  ],
};
