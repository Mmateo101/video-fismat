/* Captura la presentación en tiempos sueltos. Uso: node tools/tiempos_pres.mjs <carpeta> t1 t2 ... */
import { launch } from "./cdp.mjs";
import { servidor } from "./servidor.mjs";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const [out, ...ts] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const srv = await servidor(5601);
const b = await launch("http://127.0.0.1:5601/video/presentacion.html?render=1", { port: 9352 });
try {
  await b.waitFor("window.__ready === true && !!window.__pres", 90000);
  for (const t of ts) { await b.eval(`__pres.ir(${t}).then(()=>true)`); await new Promise((r) => setTimeout(r, 250)); writeFileSync(join(out, `t${t}.jpg`), await b.shot({ quality: 70 })); }
} finally { await b.close(); if (srv) srv.kill(); }
