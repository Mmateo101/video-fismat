/* Captura la presentación en cada pausa (para revisar y para el guion).
   Uso: node tools/pausas_pres.mjs <carpeta> [i0 i1] */
import { launch } from "./cdp.mjs";
import { servidor } from "./servidor.mjs";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const [out = "../_cuadros/pres", a = "0", z = "999"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const srv = await servidor(5601);
const b = await launch("http://127.0.0.1:5601/video/presentacion.html?render=1", { port: 9351 });
try {
  await b.waitFor("window.__ready === true && !!window.__pres", 90000);
  const p = JSON.parse(await b.eval("JSON.stringify(__pres.paradas)"));
  writeFileSync(join(out, "paradas.json"), JSON.stringify(p));
  for (let i = +a; i < Math.min(p.length, +z); i++) {
    await b.eval(`__pres.ir(${p[i]}).then(()=>true)`);
    await new Promise((r) => setTimeout(r, 250));
    writeFileSync(join(out, `p${String(i + 1).padStart(2, "0")}.jpg`), await b.shot({ quality: 80 }));
  }
  console.log("pausas", p.length);
} finally {
  if (b.errors.length) console.log("ERRORES:\n" + [...new Set(b.errors)].join("\n"));
  await b.close();
  if (srv) srv.kill();
}
