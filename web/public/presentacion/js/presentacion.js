/* Modo presentación: el video completo, pero se detiene en cada idea.
   Espacio / → / PageDown / clic del control: avanza hasta la siguiente pausa (anima).
   ← / PageUp: regresa a la pausa anterior. Shift+→: salta sin animar. Inicio: al principio.
   G: muestra el número de paso. F: pantalla completa.
   Pausas: al final de cada frase del guion del video (js/medios.js) y las marcadas en «paradas». */
(function () {
  const G = window.GUION;
  // escenas propias de la presentación (js/escenas/pres.js)
  G.escenas.unshift({ id: "portada", nombre: "Portada", dur: 4.4, voz: [], paradas: [3.3] });
  const iF = G.escenas.findIndex((e) => e.id === "final");
  G.escenas.splice(iF, 0,
    { id: "productos", nombre: "Lo que construimos", dur: 6.8, voz: [], paradas: [2.0, 3.6, 5.2] },
    { id: "enlaces", nombre: "Pruébalo tú", dur: 6.0, voz: [], paradas: [1.7, 3.0, 4.3] });
  G.escenas[G.escenas.length - 1].paradas = [5.4];   // «Gracias» se queda; el último Espacio lo recoge
  const hist = N.scenes.find((d) => d.id === "historia");
  if (hist) { hist.entrada = "zoom"; hist.quieto = true; }

  // ajustes a mano (segundos) donde la pausa automática cae a media animación; null = sin pausa
  const AJUSTE = { "equipo:0": null, "alcance:0": -1.5, "metodo:1": -1.4, "resultados:2": -1.6, "cierre:1": 0.8 };

  window.PRES_INIT = function () {
    const M = N.M;
    let paradas = [];
    G.escenas.forEach((e) => {
      // cada frase: se detiene un segundo antes de la siguiente (antes de que su ecuación se vaya);
      // la última, antes de que empiece la transición a la escena que sigue
      const loc = e.paradas || e.voz.map((v, i) => {
        const sig = e.voz[i + 1], aj = AJUSTE[e.id + ":" + i];
        if (aj === null) return null;
        return (sig ? Math.max(v.t1 + 0.2, sig.t0 - 1.0) : Math.max(v.t1 + 0.35, e.dur - 1.4)) + (aj || 0);
      }).filter((t) => t != null);
      loc.forEach((t) => paradas.push(+(e.t0 + Math.min(t, e.dur - 0.05)).toFixed(2)));
    });
    paradas.sort((a, b) => a - b);
    // quita pausas demasiado juntas (se queda la segunda)
    paradas = paradas.filter((t, i) => i === paradas.length - 1 || paradas[i + 1] - t > 1.2);
    paradas.push(+G.dur.toFixed(2));
    paradas.forEach((t) => M.addPause(t));

    const hud = K.h("div", { id: "hud" }, document.body);
    const paso = () => paradas.filter((t) => t <= M.time() + 0.02).length;
    const escena = () => (G.escenas.find((e) => M.time() >= e.t0 && M.time() < e.t1) || G.escenas[G.escenas.length - 1]).nombre;
    const pinta = () => { hud.textContent = `${paso()} / ${paradas.length} · ${escena()}`; };
    M.eventCallback("onUpdate", ((prev) => function () { prev && prev.apply(this, arguments); pinta(); })(M.eventCallback("onUpdate")));

    const ir = async (t) => { M.pause(); await window.__seek(t); pinta(); };
    const avanzar = () => {
      const t = M.time();
      const sig = paradas.find((p) => p > t + 0.02);
      if (sig == null) return;
      if (!M.paused()) return ir(sig);          // si ya está animando, termina la animación de golpe
      M.play();
    };
    const regresar = () => {
      const t = M.time();
      const ant = [...paradas].reverse().find((p) => p < t - 0.1);
      ir(ant != null ? ant : 0);
    };
    const saltar = () => { const sig = paradas.find((p) => p > M.time() + 0.02); if (sig != null) ir(sig); };

    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (k === " " || k === "PageDown" || k === "Enter" || (k === "ArrowRight" && !e.shiftKey) || k === "ArrowDown") { e.preventDefault(); avanzar(); }
      else if (k === "ArrowRight" && e.shiftKey) { e.preventDefault(); saltar(); }
      else if (k === "ArrowLeft" || k === "PageUp" || k === "ArrowUp" || k === "Backspace") { e.preventDefault(); regresar(); }
      else if (k === "Home") ir(0);
      else if (k === "End") ir(paradas[paradas.length - 2]);
      else if (k === "g" || k === "G") document.body.classList.toggle("conhud");
      else if (k === "f" || k === "F") document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    });
    window.__pres = { paradas, ir, avanzar };
    pinta();
    M.play();   // la portada se arma sola al abrir
  };
})();
