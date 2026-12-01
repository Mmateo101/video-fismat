/* Escenas que solo existen en la presentación (presentacion.html):
   portada, «lo que construimos» y los enlaces con QR. Mismo kit y paleta que el video. */

/* Mandala de anillos dentados con una onda que late al centro (portada) */
function mandalaPres(F, tl, T, { x, y, k }) {
  const { C, s, dientes } = K;
  const cO = s("g", { transform: `translate(${x},${y}) scale(${k})` }, F);
  const c = s("g", {}, cO);
  const capas = [[560, 500, 56, C.sismo], [480, 430, 48, C.sol], [410, 370, 40, C.ruido], [350, 318, 34, C.morado], [300, 272, 28, C.verde]];
  capas.forEach(([re, ri, n, col], i) => {
    const g = s("g", {}, c);
    s("path", { d: dientes(n, ri, re, i % 2 ? Math.PI / n : 0), fill: col }, g);
    tl.fromTo(g, { scale: 0, rotation: i % 2 ? 90 : -90, svgOrigin: "0 0" }, { scale: 1, rotation: 0, duration: 1.1, ease: "back.out(1.6)" }, 0.15 + i * 0.12);
    tl.to(g, { rotation: i % 2 ? -40 : 40, svgOrigin: "0 0", duration: T, ease: "none" }, 1.3);
  });
  const disco = s("circle", { r: 255, fill: C.crema }, c);
  tl.fromTo(disco, { attr: { r: 0 } }, { attr: { r: 255 }, duration: 0.8, ease: "back.out(1.8)" }, 0.7);
  const onda = s("path", { d: "M-190,10 h70 l28,-60 32,120 32,-170 32,150 26,-40 h160", fill: "none", stroke: C.sismo, "stroke-width": 14, "stroke-linecap": "round", "stroke-linejoin": "round" }, c);
  const quieto = s("path", { d: "M-190,10 h70", fill: "none", stroke: C.ruido, "stroke-width": 14, "stroke-linecap": "round" }, c);
  N.draw(tl, [quieto, onda], 1.1, 1.0, "power2.out");
  return c;
}

N.add({
  id: "portada",
  build(root, tl, T) {
    const { C, svg, particulas, h } = K;
    const F = svg(root, { fondo: C.noche });
    particulas(F, tl, T, { n: 60, colores: [C.blanco, C.sol2, C.ruido2], seed: 4, opacidad: 0.45, tam: [3, 9] });
    mandalaPres(F, tl, T, { x: 1490, y: 540, k: 0.64 });

    const kick = N.t(root, "Expo Ingenierías 2026 · Investigación", { x: 130, y: 250, w: 1000, size: 26, color: C.sol, ls: "0.2em" });
    kick.style.textTransform = "uppercase";
    const tit = N.t(root, '¿<span style="color:#E4572E">Sismo</span> o <span style="color:#5BB5D9">ruido</span>?', { x: 124, y: 300, w: 1050, size: 116, color: C.blanco });
    tit.style.fontFamily = "Fraunces";
    const sub = N.t(root, "Análisis espectral de Fourier para alertas de señales sísmicas inclusivas", { x: 130, y: 465, w: 830, size: 42, font: "body", color: C.crema, lh: 1.2 });
    const chips = h("div", { class: "abs", style: { left: "130px", top: "665px", display: "flex", gap: "18px" } }, root);
    [["Mateo", C.sismo], ["Víctor", C.ruido], ["Sofía", C.morado]].forEach(([n, c]) => h("div", { class: "pill", style: { position: "static", background: c, color: "#fff" } }, chips, n));
    const pie = N.t(root, "Análisis de Métodos Matemáticos para la Física · Dr. Luis Miguel Méndez Díaz<br>Tecnológico de Monterrey, Campus Monterrey", { x: 130, y: 930, w: 1100, size: 24, font: "body", color: C.gris2, lh: 1.4 });
    [kick, tit, sub, chips, pie].forEach((e) => gsap.set(e, { autoAlpha: 0 }));
    N.show(tl, kick, 0.3, { y: 20 });
    N.write(tl, tit, 0.6, 0.7);
    N.show(tl, sub, 1.5);
    N.show(tl, chips.children, 2.0, { stagger: 0.12, scale: 0.6 });
    gsap.set(chips, { autoAlpha: 1 });
    N.show(tl, pie, 2.5, { y: 14 });
  },
});

N.add({
  id: "productos",
  entrada: "barrido", barridoColores: ["#F6AE2D", "#E4572E", "#7B5EA7"],
  build(root, tl, T) {
    const { C, svg, particulas, h } = K;
    const F = svg(root, { fondo: C.crema });
    particulas(F, tl, T, { n: 22, colores: [C.sol, C.ruido2, C.sismo2], seed: 12, opacidad: 0.3 });
    const tit = N.t(root, "Lo que construimos", { x: 0, y: 70, w: 1920, align: "center", size: 74, color: C.tinta });
    tit.style.fontFamily = "Fraunces";
    gsap.set(tit, { autoAlpha: 0 });
    N.write(tl, tit, 0.2, 0.5);
    const A = "assets/pres/";
    const cards = [
      { t: "Análisis en Python", d: "20 sismos reales · resta espectral", img: ["analisis.jpg"], c: C.sismo },
      { t: "Página web", d: "sismo-o-ruido.vercel.app", img: ["web_portada.jpg"], c: C.ruido },
      { t: "Video animado", d: "4 minutos · voces del equipo", img: ["video.jpg"], c: C.sol },
      { t: "Dos reportes", d: "Expo (18 p.) y clase (23 p.)", img: ["reporte_expo.jpg", "reporte_clase.jpg"], c: C.morado },
      { t: "Póster científico", d: "Tamaño A0", img: ["poster.jpg"], c: C.verde },
      { t: "Tríptico", d: "Dos caras para la Expo", img: ["triptico_1.jpg", "triptico_2.jpg"], c: C.sismo2 },
    ];
    const W = 520, H = 390, X = [120, 700, 1280], Y = [200, 630];
    const els = cards.map((k, i) => {
      const e = h("div", { class: "pcard", style: { left: X[i % 3] + "px", top: Y[Math.floor(i / 3)] + "px", width: W + "px", height: H + "px" } }, root);
      const fotos = h("div", { class: "pfotos", style: { background: k.c } }, e);
      k.img.forEach((f) => h("img", { src: A + f, alt: k.t }, fotos));
      h("div", { class: "ptxt" }, e, `<span class="pnum" style="background:${k.c}">${i + 1}</span><b>${k.t}</b><small>${k.d}</small>`);
      gsap.set(e, { autoAlpha: 0 });
      return e;
    });
    // de dos en dos: la presentación se detiene después de cada par
    [0.8, 2.4, 4.0].forEach((t, j) => N.show(tl, els.slice(j * 2, j * 2 + 2), t, { y: 60, scale: 0.85, stagger: 0.18, dur: 0.7 }));
  },
});

N.add({
  id: "enlaces",
  entrada: "zoom",
  build(root, tl, T) {
    const { C, svg, particulas, h, s } = K;
    const F = svg(root, { fondo: C.noche });
    particulas(F, tl, T, { n: 50, colores: [C.blanco, C.sol2], seed: 21, opacidad: 0.4, tam: [3, 8] });
    const tit = N.t(root, "Pruébalo tú", { x: 0, y: 70, w: 1920, align: "center", size: 80, color: C.blanco });
    tit.style.fontFamily = "Fraunces";
    const sub = N.t(root, "Escanea el código o da clic en el botón", { x: 0, y: 172, w: 1920, align: "center", size: 34, font: "body", color: C.sol2 });
    [tit, sub].forEach((e) => gsap.set(e, { autoAlpha: 0 }));
    N.write(tl, tit, 0.15, 0.4);
    N.show(tl, sub, 0.4, { y: 14 });
    const Q = window.QRS || {};
    const datos = [
      { k: "vercel", t: "Prototipo web", url: "sismo-o-ruido.vercel.app", c: C.sismo },
      { k: "expo", t: "Expo Ingenierías", url: "expoing.vercel.app · nuestro proyecto", c: C.sol },
      { k: "github", t: "Código en GitHub", url: "github.com/Mmateo101/video-fismat", c: C.ruido },
    ];
    datos.forEach((d, i) => {
      const e = h("div", { class: "qcard", style: { left: 135 + i * 575 + "px", top: "255px" } }, root);
      h("div", { class: "qband", style: { background: d.c } }, e, d.t);
      const m = (Q[d.k] || {}).m || [[0]], n = m.length;
      const q = s("svg", { viewBox: `-2 -2 ${n + 4} ${n + 4}`, class: "qsvg", "shape-rendering": "crispEdges" }, e);
      let path = "";
      m.forEach((fila, y) => fila.forEach((v, x) => { if (v) path += `M${x},${y}h1v1h-1z`; }));
      s("rect", { x: -2, y: -2, width: n + 4, height: n + 4, fill: "#fff" }, q);
      s("path", { d: path, fill: C.tinta }, q);
      h("div", { class: "qurl" }, e, d.url);
      h("a", { class: "qbtn", href: (Q[d.k] || {}).url || "#", target: "_blank", rel: "noopener", style: { background: d.c } }, e, "Abrir ↗");
      gsap.set(e, { autoAlpha: 0 });
      N.show(tl, e, 0.6 + i * 1.3, { y: 80, scale: 0.8, dur: 0.75 });
    });
  },
});
