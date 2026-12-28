(() => {
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const plano = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const main = $("#contenido"), menu = $("#menu"), botonMenu = $(".boton-menu");
  if (typeof PROYECTOS === "undefined") {
    main.textContent = "Hay un error de escritura en contenido.js: revisa si falta una coma, una comilla o una llave en lo último que editaste.";
    return;
  }
  const CATEGORIAS = { proyectos: ["Proyectos", PROYECTOS], investigaciones: ["Investigaciones", INVESTIGACIONES] };
  const TODO = [...PROYECTOS, ...INVESTIGACIONES];
  $('.menu a[href="#/investigaciones"]').hidden = !INVESTIGACIONES.length;
  CATEGORIAS.buscar = ["Buscar", TODO];
  const claveDe = p => INVESTIGACIONES.includes(p) ? "investigaciones" : "proyectos";
  const estado = { tipo: "", busca: "", vista: "grilla", columnas: innerWidth < 700 ? 2 : 5 };

  const enlace = p => `#/ficha/${encodeURIComponent(p.num)}`;
  const medidas = im => im.formato ? ` width="${im.formato[0] * 400}" height="${im.formato[1] * 400}"` : "";
  const imagen = (im, alt, perezosa = true) =>
    `<img src="${esc(im.src)}" alt="${esc(alt)}"${medidas(im)}${perezosa ? ' loading="lazy"' : ""}>`;
  const datos = pares => `<dl class="datos">${pares.filter(d => d[1]).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;

  /* ---------- Inicio ---------- */
  function inicio() {
    main.innerHTML = `
      <h1 class="presentacion">${esc(PERFIL.presentacion)}</h1>
      <div class="etiquetas">
        <a class="etiqueta" href="#/proyectos">Proyectos</a>
        ${INVESTIGACIONES.length ? `<a class="etiqueta" href="#/investigaciones">Investigaciones</a>` : ""}
        <a class="etiqueta" href="#/sobre-mi">Sobre mí</a>
      </div>
      <form class="buscador"><span aria-hidden="true">→</span><input type="search" aria-label="Buscar proyectos e investigaciones" placeholder="Buscar en el portafolio"></form>
      ${TODO.filter(p => p.imagenes.length).map((p, i) => `
        <a class="portada" href="${enlace(p)}">
          ${imagen(p.imagenes[0], p.imagenes[0].pie, i > 0)}
          <div class="rotulo"><h2>${esc(p.num)} ${esc(p.titulo)}</h2><span class="tenue">${esc(p.lugar || p.tipo)}</span></div>
        </a>`).join("")}`;

    $(".buscador").addEventListener("submit", e => {
      e.preventDefault();
      estado.busca = $("input", e.target).value; location.hash = "#/buscar";
    });
  }

  /* ---------- Proyectos ---------- */
  function indice(clave) {
    const [nombre, fuente] = CATEGORIAS[clave];
    const tipos = [...new Set(fuente.map(p => p.tipo).filter(Boolean))];
    if (clave !== "buscar") estado.busca = "";
    if (!tipos.includes(estado.tipo) || clave === "buscar") estado.tipo = "";
    main.innerHTML = `
      <h1 class="oculto">${esc(nombre)}</h1>
      <div class="barra">
        <input type="search" aria-label="Buscar" placeholder="Buscar" value="${esc(estado.busca)}">
        <div class="vistas">
          <button type="button" data-vista="grilla">Grilla</button>
          <button type="button" data-vista="lista">Lista</button>
        </div>
      </div>
      <div class="etiquetas">${tipos.map(t => `<button type="button" class="etiqueta" data-tipo="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      <div class="resultados"></div>
      <div class="rotulo-flotante" aria-hidden="true" hidden></div>
      <div class="zoom">
        <button type="button" data-paso="1" aria-label="Imágenes más pequeñas">−</button>
        <button type="button" data-paso="-1" aria-label="Imágenes más grandes">+</button>
      </div>`;
    const caja = $(".resultados"), rotulo = $(".rotulo-flotante");

    function pintar() {
      const q = plano(estado.busca.trim());
      const lista = fuente.filter(p => (!estado.tipo || p.tipo === estado.tipo) &&
        (!q || plano([p.num, p.titulo, p.lugar, p.tipo, p.curso, p.programas, p.equipo, p.texto, p.mas].join(" ")).includes(q)));
      $$("[data-vista]", main).forEach(b => b.setAttribute("aria-pressed", b.dataset.vista === estado.vista));
      $$("[data-tipo]", main).forEach(b => b.setAttribute("aria-pressed", b.dataset.tipo === estado.tipo));
      $(".zoom").hidden = estado.vista !== "grilla" || !lista.length;
      rotulo.hidden = true;
      if (!lista.length) {
        caja.innerHTML = `<p class="vacio">${fuente.length ? "Nada coincide. Prueba con otra palabra o quita el filtro." : "Aún no hay contenido en esta sección."}</p>`;
      } else if (estado.vista === "lista") {
        caja.innerHTML = `<div class="lista">${lista.map(p => `<a href="${enlace(p)}"><span>${esc(p.num)}</span><span>${esc(p.titulo)}</span><span>${esc(p.lugar)}</span><span>${esc(p.tipo)}</span></a>`).join("")}</div>`;
      } else {
        caja.innerHTML = `<div class="grilla">${lista.flatMap(p => p.imagenes.map(im =>
          `<a href="${enlace(p)}" data-rotulo="${esc(p.num + " " + p.titulo)}">${imagen(im, `${p.titulo}: ${im.pie}`)}</a>`)).join("")}</div>`;
        columnas(0);
      }
    }
    function columnas(paso) {
      const max = innerWidth < 700 ? 4 : 9;
      estado.columnas = Math.min(max, Math.max(1, estado.columnas + paso));
      $(".grilla")?.style.setProperty("--columnas", estado.columnas);
      $('[data-paso="1"]').disabled = estado.columnas === max;
      $('[data-paso="-1"]').disabled = estado.columnas === 1;
    }

    $(".barra input").addEventListener("input", e => { estado.busca = e.target.value; pintar(); });
    $$("[data-vista]", main).forEach(b => b.addEventListener("click", () => { estado.vista = b.dataset.vista; pintar(); }));
    $$("[data-tipo]", main).forEach(b => b.addEventListener("click", () => {
      estado.tipo = estado.tipo === b.dataset.tipo ? "" : b.dataset.tipo; pintar();
    }));
    $$("[data-paso]", main).forEach(b => b.addEventListener("click", () => columnas(+b.dataset.paso)));
    const mostrar = e => {
      const a = e.target.closest("[data-rotulo]");
      rotulo.hidden = !a;
      if (a) rotulo.textContent = a.dataset.rotulo;
    };
    caja.addEventListener("pointerover", mostrar);
    caja.addEventListener("focusin", mostrar);
    caja.addEventListener("pointerleave", () => { rotulo.hidden = true; });
    pintar();
  }

  /* ---------- Ficha ---------- */
  function ficha(p) {
    const secciones = [...new Set(p.imagenes.map(im => im.seccion))];
    const orden = secciones.flatMap(s => p.imagenes.filter(im => im.seccion === s));
    const grupo = CATEGORIAS[claveDe(p)][1], sig = grupo[(grupo.indexOf(p) + 1) % grupo.length];
    main.innerHTML = `
      <article class="ficha">
        <h1>${esc(p.num)} ${esc(p.titulo)}</h1>
        ${p.lugar ? `<p class="lugar">${esc(p.lugar)}</p>` : ""}
        <div class="texto"><p>${esc(p.texto)}</p>${p.mas ? `<p class="mas" hidden>${esc(p.mas)}</p>` : ""}</div>
        ${p.mas ? `<button type="button" class="ampliar" aria-expanded="false" aria-label="Leer más">+</button>` : ""}
        ${datos([["Tipo", p.tipo], ["Curso", p.curso], ["Programas", p.programas], ["Equipo", p.equipo]])}
        ${secciones.map(s => `<section class="bloque"><h2>${esc(s)}</h2>${orden.filter(im => im.seccion === s).map(im => `
          <figure><button type="button" data-lamina="${orden.indexOf(im)}" aria-label="Ampliar: ${esc(im.pie)}">${imagen(im, im.pie, orden.indexOf(im) > 0)}</button>
          <figcaption>${esc(im.pie)}</figcaption></figure>`).join("")}</section>`).join("")}
        <a class="siguiente" href="${enlace(sig)}"><span class="tenue">Siguiente</span><br>${esc(sig.num)} ${esc(sig.titulo)}</a>
      </article>
      <div class="indice">
        <div id="lista-indice" hidden>${secciones.map((s, i) => `<button type="button" data-ir="${i}">${esc(s)}</button>`).join("")}</div>
        <button type="button" class="abre-indice" aria-expanded="false" aria-controls="lista-indice">Índice</button>
      </div>`;
    const mas = $(".ampliar");
    mas?.addEventListener("click", () => {
      const abrir = $(".mas").hidden;
      $(".mas").hidden = !abrir;
      mas.textContent = abrir ? "−" : "+";
      mas.setAttribute("aria-expanded", abrir);
      mas.setAttribute("aria-label", abrir ? "Leer menos" : "Leer más");
    });
    const indice = $("#lista-indice"), abre = $(".abre-indice");
    const alternar = ver => { indice.hidden = !ver; abre.setAttribute("aria-expanded", ver); };
    abre.addEventListener("click", () => alternar(indice.hidden));
    $$("[data-ir]", main).forEach(b => b.addEventListener("click", () => {
      $$(".bloque", main)[+b.dataset.ir].scrollIntoView();
      alternar(false);
    }));
    $$("[data-lamina]", main).forEach(b => b.addEventListener("click", () => visor.abrir(orden, +b.dataset.lamina)));
  }

  /* ---------- Sobre mí ---------- */
  function sobreMi() {
    main.innerHTML = `
      <h1>${esc(PERFIL.nombre)}</h1>
      <div class="texto">${PERFIL.bio.map(t => `<p>${esc(t)}</p>`).join("")}</div>
      ${datos(PERFIL.datos)}
      <div class="enlaces">${PERFIL.enlaces.map(e => `<a class="etiqueta" href="${esc(e.url)}">${esc(e.texto)}</a>`).join("")}</div>`;
  }

  /* ---------- Visor con zoom ---------- */
  const visor = (() => {
    const dlg = $(".visor"), lienzo = $(".lienzo"), img = $("img", lienzo);
    let fotos = [], n = 0, z = 1, x = 0, y = 0;
    const dedos = new Map();
    const aplicar = () => {
      const w = lienzo.clientWidth, h = lienzo.clientHeight;
      x = Math.min(0, Math.max(w - w * z, x));
      y = Math.min(0, Math.max(h - h * z, y));
      img.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
    };
    const zoom = (f, cx = lienzo.clientWidth / 2, cy = lienzo.clientHeight / 2) => {
      const nuevo = Math.min(10, Math.max(1, z * f));
      x = cx - (cx - x) * nuevo / z;
      y = cy - (cy - y) * nuevo / z;
      z = nuevo; aplicar();
    };
    const ver = i => {
      n = (i + fotos.length) % fotos.length;
      const foto = fotos[n];
      img.src = foto.src; img.alt = foto.pie;
      if (foto.grande) {
        // Muestra la versión liviana y la cambia por la de alta cuando termina de cargar
        const alta = new Image();
        alta.onload = () => { if (fotos[n] === foto) img.src = foto.grande; };
        alta.src = foto.grande;
      }
      $(".visor-pie").textContent = `${n + 1}/${fotos.length}  ${fotos[n].pie}`;
      z = 1; x = y = 0; aplicar();
    };
    const acciones = {
      anterior: () => ver(n - 1), siguiente: () => ver(n + 1),
      acercar: () => zoom(1.5), alejar: () => zoom(1 / 1.5), cerrar: () => dlg.close()
    };
    $$("[data-accion]", dlg).forEach(b => b.addEventListener("click", acciones[b.dataset.accion]));
    dlg.addEventListener("keydown", e => {
      const a = { ArrowLeft: "anterior", ArrowRight: "siguiente", "+": "acercar", "-": "alejar" }[e.key];
      if (a) { e.preventDefault(); acciones[a](); }
    });
    dlg.addEventListener("close", () => { document.body.style.overflow = ""; dedos.clear(); });
    lienzo.addEventListener("wheel", e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY); }, { passive: false });
    lienzo.addEventListener("dblclick", e => zoom(z > 1 ? 1 / z : 3, e.clientX, e.clientY));
    lienzo.addEventListener("pointerdown", e => { lienzo.setPointerCapture(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]); });
    lienzo.addEventListener("pointermove", e => {
      const antes = dedos.get(e.pointerId);
      if (!antes) return;
      const otro = [...dedos].find(([id]) => id !== e.pointerId)?.[1];
      const ahora = [e.clientX, e.clientY];
      dedos.set(e.pointerId, ahora);
      if (otro) {
        const d = p => Math.hypot(p[0] - otro[0], p[1] - otro[1]) || 1;
        zoom(d(ahora) / d(antes), (ahora[0] + otro[0]) / 2, (ahora[1] + otro[1]) / 2);
      } else { x += ahora[0] - antes[0]; y += ahora[1] - antes[1]; aplicar(); }
    });
    for (const ev of ["pointerup", "pointercancel"]) lienzo.addEventListener(ev, e => dedos.delete(e.pointerId));
    addEventListener("resize", () => { if (dlg.open) aplicar(); });
    return {
      abrir(lista, i) { fotos = lista; dlg.showModal(); document.body.style.overflow = "hidden"; ver(i); },
      cerrar() { if (dlg.open) dlg.close(); }
    };
  })();

  /* ---------- Menú y tema ---------- */
  function abrirMenu(ver) {
    menu.hidden = !ver; main.inert = ver;
    botonMenu.textContent = ver ? "Cerrar" : "Menú";
    botonMenu.setAttribute("aria-expanded", ver);
    document.body.style.overflow = ver ? "hidden" : "";
  }
  botonMenu.addEventListener("click", () => abrirMenu(menu.hidden));
  $$("a", menu).concat($$(".cabecera a")).forEach(a => a.addEventListener("click", () => abrirMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { abrirMenu(false); botonMenu.focus(); } });

  const botonTema = $(".boton-tema");
  function tema(t) {
    document.documentElement.dataset.tema = t;
    botonTema.textContent = t === "claro" ? "Cambiar a fondo oscuro" : "Cambiar a fondo claro";
    try { localStorage.setItem("tema", t); } catch {}
  }
  botonTema.addEventListener("click", () => tema(document.documentElement.dataset.tema === "claro" ? "oscuro" : "claro"));
  let guardado; try { guardado = localStorage.getItem("tema"); } catch {}
  tema(guardado === "claro" ? "claro" : "oscuro");

  /* ---------- Navegación ---------- */
  const alturas = {};
  let actual = "", porClic = false;
  history.scrollRestoration = "manual";
  addEventListener("scroll", () => { if (location.hash === actual) alturas[actual] = scrollY; }, { passive: true });
  document.addEventListener("click", e => { if (e.target.closest('a[href^="#"]')) porClic = true; });

  function ruta(primera) {
    const partes = location.hash.replace(/^#\/?/, "").split("/");
    const p = partes[0] === "ficha" && TODO.find(q => q.num === decodeURIComponent(partes[1] || ""));
    visor.cerrar(); abrirMenu(false);
    let clave = "";
    if (p) { ficha(p); clave = claveDe(p); }
    else if (Object.hasOwn(CATEGORIAS, partes[0])) { clave = partes[0]; indice(clave); }
    else if (partes[0] === "sobre-mi") sobreMi();
    else inicio();
    const seccion = clave ? CATEGORIAS[clave][0] : "";
    $(".cabecera .seccion").textContent = seccion;
    $(".cabecera .seccion").href = "#/" + clave;
    document.title = [p ? `${p.num} ${p.titulo}` : seccion, PERFIL.nombre].filter(Boolean).join(" – ");
    actual = location.hash;
    scrollTo(0, porClic ? 0 : alturas[actual] || 0);
    porClic = false;
    if (primera !== true) main.focus({ preventScroll: true });
  }
  $(".marca").textContent = PERFIL.siglas;
  $(".marca").setAttribute("aria-label", `${PERFIL.nombre}, inicio`);
  addEventListener("hashchange", ruta);
  ruta(true);
})();
