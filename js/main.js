/* Lee PORTAFOLIO (js/data.js) y llena la página. Normalmente no necesitas editar este archivo. */
(function () {
  "use strict";

  const D = PORTAFOLIO;
  const $ = (sel) => document.querySelector(sel);

  // Escapa texto para insertarlo seguro en HTML
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Íconos SVG ----------
  const svg = (path, extra = "") =>
    `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${path}</svg>`;

  const ICONOS = {
    github: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>`,
    email: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    externo: svg('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
    descarga: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>'),
    sol: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    luna: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>'),
    menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    cerrar: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
    idea: svg('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2Z"/>'),
  };

  const iniciales = (nombre) =>
    nombre.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");

  // ---------- INICIO ----------
  function renderHero() {
    $("#hero-nombre").textContent = D.nombre;
    $("#hero-rol").textContent = D.rol;
    $("#hero-ubicacion").textContent = D.ubicacion || "";
    $("#hero-disponible").hidden = !D.disponible;
    $("#logo").textContent = iniciales(D.nombre);

    const foto = $("#hero-foto");
    foto.src = D.foto;
    foto.alt = `Foto de ${D.nombre}`;

    const cv = $("#hero-cv");
    if (D.cv) {
      cv.href = D.cv;
      cv.innerHTML = `${ICONOS.descarga} Descargar CV`;
    } else {
      cv.remove();
    }

    $("#hero-redes").innerHTML = enlacesRedes()
      .map((r) => `<a href="${esc(r.url)}" ${r.ext ? 'target="_blank" rel="noopener"' : ""} aria-label="${r.nombre}" title="${r.nombre}">${r.icono}</a>`)
      .join("");
  }

  function enlacesRedes() {
    const c = D.contacto || {};
    const r = [];
    if (c.github) r.push({ nombre: "GitHub", url: c.github, icono: ICONOS.github, ext: true, texto: c.github.replace(/^https?:\/\/(www\.)?/, "") });
    if (c.linkedin) r.push({ nombre: "LinkedIn", url: c.linkedin, icono: ICONOS.linkedin, ext: true, texto: c.linkedin.replace(/^https?:\/\/(www\.)?/, "") });
    if (c.email) r.push({ nombre: "Correo", url: `mailto:${c.email}`, icono: ICONOS.email, ext: false, texto: c.email });
    return r;
  }

  // ---------- SOBRE MÍ ----------
  function renderSobreMi() {
    const parrafos = (D.sobreMi || []).map((p) => `<p>${esc(p)}</p>`).join("");
    const busco = D.buscando ? `<p class="sobre-mi__busco"><strong>Qué busco:</strong> ${esc(D.buscando)}</p>` : "";
    $("#sobre-mi-texto").innerHTML = parrafos + busco;
  }

  // ---------- PROYECTOS ----------
  function renderProyectos() {
    $("#lista-proyectos").innerHTML = (D.proyectos || [])
      .map((p) => {
        const tags = (p.tecnologias || []).map((t) => `<li>${esc(t)}</li>`).join("");
        const demo = p.demo
          ? `<a class="btn btn--primario btn--chico" href="${esc(p.demo)}" target="_blank" rel="noopener">${ICONOS.externo} Demo en vivo</a>`
          : "";
        const repo = p.repo
          ? `<a class="btn btn--secundario btn--chico" href="${esc(p.repo)}" target="_blank" rel="noopener">${ICONOS.github} Código</a>`
          : "";
        const aprendizaje = p.aprendizaje
          ? `<div class="proyecto__aprendizaje">${ICONOS.idea}<p><strong>Desafío / aprendizaje:</strong> ${esc(p.aprendizaje)}</p></div>`
          : "";
        return `
          <article class="proyecto">
            <div class="proyecto__imagen">
              <img src="${esc(p.imagen)}" alt="Captura de ${esc(p.titulo)}" loading="lazy" width="640" height="400" />
            </div>
            <div class="proyecto__cuerpo">
              <h3>${esc(p.titulo)}</h3>
              <p>${esc(p.problema)}</p>
              <ul class="tags" aria-label="Tecnologías">${tags}</ul>
              ${aprendizaje}
              <div class="proyecto__links">${demo}${repo}</div>
            </div>
          </article>`;
      })
      .join("");
  }

  // ---------- HABILIDADES ----------
  function renderHabilidades() {
    $("#lista-habilidades").innerHTML = (D.habilidades || [])
      .map(
        (g) => `
        <div class="habilidad">
          <h3>${esc(g.grupo)}</h3>
          <ul class="chips">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        </div>`
      )
      .join("");
  }

  // ---------- EXPERIENCIA / FORMACIÓN ----------
  function itemLinea(titulo, lugar, periodo, descripcion) {
    return `
      <li>
        <span class="linea-tiempo__periodo">${esc(periodo)}</span>
        <h4>${esc(titulo)}</h4>
        <p class="linea-tiempo__lugar">${esc(lugar)}</p>
        ${descripcion ? `<p>${esc(descripcion)}</p>` : ""}
      </li>`;
  }

  function renderTrayectoria() {
    $("#lista-experiencia").innerHTML = (D.experiencia || [])
      .map((e) => itemLinea(e.cargo, e.lugar, e.periodo, e.descripcion))
      .join("");
    $("#lista-formacion").innerHTML = (D.formacion || [])
      .map((f) => itemLinea(f.titulo, f.lugar, f.periodo, f.descripcion))
      .join("");
  }

  // ---------- CONTACTO ----------
  function renderContacto() {
    $("#lista-contacto").innerHTML = enlacesRedes()
      .map(
        (r) => `
        <li>
          <a href="${esc(r.url)}" ${r.ext ? 'target="_blank" rel="noopener"' : ""}>
            <span class="contacto__icono">${r.icono}</span>
            <span><small>${r.nombre}</small>${esc(r.texto)}</span>
          </a>
        </li>`
      )
      .join("");

    const form = $("#formulario");
    const estado = $("#form-estado");
    const formspree = (D.contacto && D.contacto.formspreeId) || "";

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      if (!form.checkValidity()) {
        estado.textContent = "Completa todos los campos con un correo válido.";
        estado.className = "formulario__estado error";
        form.reportValidity();
        return;
      }
      const datos = new FormData(form);

      // Sin Formspree: abre el cliente de correo del visitante
      if (!formspree) {
        const asunto = encodeURIComponent(`Contacto desde el portafolio – ${datos.get("nombre")}`);
        const cuerpo = encodeURIComponent(`${datos.get("mensaje")}\n\n— ${datos.get("nombre")} (${datos.get("email")})`);
        window.location.href = `mailto:${D.contacto.email}?subject=${asunto}&body=${cuerpo}`;
        return;
      }

      const boton = form.querySelector("button");
      boton.disabled = true;
      estado.textContent = "Enviando…";
      estado.className = "formulario__estado";
      try {
        const res = await fetch(`https://formspree.io/f/${formspree}`, {
          method: "POST",
          body: datos,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error();
        form.reset();
        estado.textContent = "¡Mensaje enviado! Te responderé pronto.";
        estado.className = "formulario__estado ok";
      } catch {
        estado.textContent = `No se pudo enviar. Escríbeme directo a ${D.contacto.email}.`;
        estado.className = "formulario__estado error";
      } finally {
        boton.disabled = false;
      }
    });
  }

  // ---------- TEMA CLARO / OSCURO ----------
  function iniciarTema() {
    const btn = $("#btn-tema");
    const pintar = () => {
      const oscuro = document.documentElement.dataset.tema === "oscuro";
      btn.innerHTML = oscuro ? ICONOS.sol : ICONOS.luna;
    };
    btn.addEventListener("click", () => {
      const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
      document.documentElement.dataset.tema = nuevo;
      localStorage.setItem("tema", nuevo);
      pintar();
    });
    pintar();
  }

  // ---------- MENÚ MÓVIL ----------
  function iniciarMenu() {
    const btn = $("#btn-menu");
    const menu = $("#menu");
    const set = (abierto) => {
      menu.classList.toggle("abierto", abierto);
      btn.setAttribute("aria-expanded", String(abierto));
      btn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
      btn.innerHTML = abierto ? ICONOS.cerrar : ICONOS.menu;
    };
    btn.addEventListener("click", () => set(!menu.classList.contains("abierto")));
    menu.addEventListener("click", (e) => e.target.closest("a") && set(false));
    document.addEventListener("keydown", (e) => e.key === "Escape" && set(false));
    set(false);
  }

  // ---------- Resalta la sección visible en el menú ----------
  function iniciarScrollSpy() {
    const links = [...document.querySelectorAll(".nav__links a")];
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((l) => l.classList.toggle("activo", l.getAttribute("href") === `#${en.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => obs.observe(s));
  }

  // ---------- Animación suave al aparecer ----------
  function iniciarRevelar() {
    const els = document.querySelectorAll(".revelar");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
  }

  // ---------- Inicio ----------
  renderHero();
  renderSobreMi();
  renderProyectos();
  renderHabilidades();
  renderTrayectoria();
  renderContacto();
  iniciarTema();
  iniciarMenu();
  iniciarScrollSpy();
  iniciarRevelar();
  $("#anio").textContent = new Date().getFullYear();
  $("#pie-nombre").textContent = D.nombre;
})();
