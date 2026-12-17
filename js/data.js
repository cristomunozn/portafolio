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
  nombre: "Cristóbal Muñoz",
  rol: "Ingeniero en Informática · Desarrollador web y datos",
  ubicacion: "Santiago, Chile · Disponible remoto",
  foto: "assets/foto.jpg",            // Foto de perfil cuadrada (800x800)
  cv: "assets/CV_Cristobal_Munoz_Neira.pdf",
  disponible: true,                   // true = muestra "Disponible para trabajar"

  // ---------- SOBRE MÍ (3 o 4 líneas) ----------
  sobreMi: [
    "Soy Ingeniero en Informática con experiencia en desarrollo web, análisis de datos y soporte de sistemas. Trabajo con JavaScript, React, SQL Server y Power BI, y también desarrollo aplicaciones de escritorio con Electron.",
    "Me motiva automatizar procesos que hoy se hacen a mano: en mi pasantía en la Dirección de Educación Pública digitalicé formularios y construí métricas en Power BI para apoyar la toma de decisiones.",
  ],
  buscando: "Busco un rol como desarrollador web (full stack o frontend) o en áreas de datos, en un equipo donde pueda aportar desde el primer día y seguir creciendo.",

  // ---------- CONTACTO ----------
  contacto: {
    email: "cristo.munozn@gmail.com",
    linkedin: "https://www.linkedin.com/in/cristobal-muñoz-04366a32a",
    github: "https://github.com/cristomunozn",
    // Opcional: crea un formulario gratis en https://formspree.io y pega aquí su ID
    // (la parte final de la URL, ej: "xyzabcd"). Si lo dejas vacío, el formulario
    // abrirá el programa de correo del visitante.
    formspreeId: "",
  },

  // ---------- PROYECTOS (lo más importante: de 3 a 6) ----------
  // imagen: captura o GIF en assets/proyectos/ (proporción ~16:10, ej. 1280x800)
  proyectos: [
    {
      titulo: "Finanz App · Finanzas personales",
      imagen: "assets/proyectos/finanz-app.jpg",
      problema:
        "App móvil y web para controlar tus gastos sin esfuerzo: registras un movimiento solo con monto y categoría, y te dice cuánto puedes gastar hoy hasta tu próximo pago. Incluye metas de ahorro, rachas, estadísticas por categoría y mes, y exportación a CSV para analizar los datos en Power BI.",
      tecnologias: ["TypeScript", "React Native", "Node.js", "Express", "PostgreSQL", "API REST", "Docker", "GitHub Actions", "Vitest"],
      aprendizaje:
        "Diseñé el backend en capas con el patrón repositorio (PostgreSQL o memoria sin tocar la lógica) y armé un pipeline de CI que corre 47 tests contra PostgreSQL real, prueba la imagen Docker y publica la demo web automáticamente.",
      demo: "https://cristomunozn.github.io/finanz-app/",
      repo: "https://github.com/cristomunozn/finanz-app",
    },
    {
      titulo: "CorteYa · Reservas para barbería",
      imagen: "assets/proyectos/corteya.jpg",
      problema:
        "Sistema web de reservas: el cliente elige servicio, barbero y hora en menos de un minuto y recibe un código para consultar o cancelar su cita sin crear cuenta. El barbero tiene un panel protegido con la agenda del día por barbero y estadísticas mensuales de reservas, ingresos y cancelaciones.",
      tecnologias: ["Java", "Spring Boot", "Spring Security", "JPA / Hibernate", "PostgreSQL", "Flyway", "React", "Bootstrap 5", "JUnit", "Docker", "GitHub Actions"],
      aprendizaje:
        "Evité las dobles reservas con un bloqueo pesimista en la base de datos y lo comprobé con un test de concurrencia de 6 hilos. La CI corre los tests contra H2 y PostgreSQL real y levanta todo con Docker Compose antes de publicar la demo.",
      demo: "https://cristomunozn.github.io/corteya/",
      repo: "https://github.com/cristomunozn/corteya",
    },
    {
      titulo: "Duelo Austral · Juego de cartas",
      imagen: "assets/proyectos/duelo-austral.jpg",
      problema:
        "Juego de cartas coleccionables para móvil con leyendas, próceres y personajes populares de Chile. Partidas de 6 turnos contra una IA en tres lugares con efectos propios, 36 cartas en 4 rarezas, sobres, colección y armado de mazos. Las cartas se agregan editando un JSON validado, sin tocar código. Se juega en el navegador o como APK de Android.",
      tecnologias: ["Godot 4", "GDScript", "Android", "IA de juego", "JSON", "Testing", "GitHub Actions"],
      aprendizaje:
        "Separé las reglas de la interfaz para que una partida se pueda copiar y simular: la IA prueba cada jugada sobre copias, y un simulador de cientos de partidas me sirvió para balancear las cartas. La CI corre los tests, juega una partida completa usando la interfaz y publica la versión web y el APK.",
      demo: "https://cristomunozn.github.io/duelo-austral/",
      repo: "https://github.com/cristomunozn/duelo-austral",
    },
    {
      titulo: "VisitaSegura · Registro de visitas con QR",
      imagen: "assets/proyectos/placeholder.svg",   // TODO: captura o modelo de datos
      problema:
        "Proyecto de título (equipo de 3). La sede Duoc UC San Bernardo registraba sus visitas a mano, con demoras y registros duplicados. Diseñamos una plataforma que registra el ingreso y la salida escaneando el QR del carnet, con base de datos centralizada y reportes por rango de fechas exportables a PDF o Excel.",
      tecnologias: ["Lectura QR", "Base de datos relacional", "Modelado de datos", "Reportes PDF/Excel", "Scrum"],
      aprendizaje:
        "Gestionamos el proyecto con Scrum (backlog priorizado, historias de usuario y sprints) y resolvimos cómo validar QR inválidos o duplicados antes de guardarlos en la base de datos.",
      demo: "",
      repo: "https://github.com/cristomunozn/Plataforma-Digital-para-el-Registro-Automatizado-de-Ingresos",
    },
  ],

  // ---------- HABILIDADES (agrupadas, sin porcentajes) ----------
  habilidades: [
    { grupo: "Lenguajes y frameworks", items: ["JavaScript", "TypeScript", "Java", "Python", "HTML5", "CSS3", "React", "React Native", "Node.js", "Express", "Electron", "Spring Boot", "Bootstrap 5"] },
    { grupo: "Datos", items: ["SQL Server", "PostgreSQL", "SQLite", "Modelado de bases de datos", "Power BI"] },
    { grupo: "Herramientas", items: ["Git", "GitHub", "Linux", "Docker", "Godot", "AWS (básico)", "DevOps (básico)", "Android Studio"] },
    { grupo: "Desarrollo", items: ["APIs REST", "Arquitectura MVC", "Arquitectura de aplicaciones", "UX/UI", "Testing", "Scrum"] },
    { grupo: "Competencias", items: ["Liderazgo", "Trabajo en equipo", "Resolución de conflictos", "Aprendizaje continuo"] },
  ],

  // ---------- EXPERIENCIA ----------
  experiencia: [
    {
      cargo: "Soporte Operacional de Plataforma Web",
      lugar: "Dirección de Tránsito, Municipalidad de San Bernardo",
      periodo: "2026",
      descripcion:
        "Gestioné y actualicé permisos de circulación en las plataformas digitales municipales durante el proceso de traslado web, validé documentación de trámites vehiculares cuidando la consistencia de los registros y orienté a usuarios en sus trámites digitales.",
    },
    {
      cargo: "Desarrollador Web (pasantía de 180 horas)",
      lugar: "Dirección de Educación Pública",
      periodo: "2025",
      descripcion:
        "Desarrollé y mantuve módulos web con JavaScript, HTML, Bootstrap y SQL Server. Implementé formularios digitales que automatizaron procesos documentales entre los SLEP y los departamentos jurídicos, y generé métricas e indicadores en Power BI para el seguimiento operativo.",
    },
    {
      cargo: "Verificador de Imagen y Soporte TI",
      lugar: "Autopista Central",
      periodo: "2019 – 2020 y 2022 – 2024",
      descripcion:
        "Verifiqué imágenes vehiculares capturadas por sistemas automatizados, revisé la clasificación de eventos de tránsito en sistemas internos y di soporte TI a usuarios internos (software de escritorio y acceso a plataformas).",
    },
  ],

  // ---------- FORMACIÓN (estudios, cursos, certificaciones) ----------
  formacion: [
    {
      titulo: "Ingeniería en Informática",
      lugar: "Duoc UC",
      periodo: "2021 – 2025",
      descripcion: "",
    },
    {
      titulo: "DevOps Crash Course",
      lugar: "SoftServe Academy",
      periodo: "2025 · 6 meses",
      descripcion: "",
    },
  ],
};
