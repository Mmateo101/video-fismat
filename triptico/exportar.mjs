/* Exporta triptico.html a PDF carta horizontal, dos caras. Uso: node triptico/exportar.mjs */
import { launch, sleep } from "../video/tools/cdp.mjs";
import { servidor } from "../video/tools/servidor.mjs";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const aqui = dirname(fileURLToPath(import.meta.url));
const srv = await servidor(5601);
const b = await launch("http://127.0.0.1:5601/triptico/triptico.html", { width: 1056, height: 1632, port: 9337 });
try {
  await b.waitFor("document.readyState === 'complete' && document.fonts.status === 'loaded'", 30000);
  await sleep(600);
  const pdf = await b.send("Page.printToPDF", { paperWidth: 11, paperHeight: 8.5, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, printBackground: true, preferCSSPageSize: true });
  writeFileSync(join(aqui, "Triptico_SismoORuido.pdf"), Buffer.from(pdf.data, "base64"));
  const desb = await b.eval("JSON.stringify([...document.querySelectorAll('.panel')].map(p => p.scrollHeight - p.clientHeight))");
  console.log("desborde por panel (px, debe ser 0):", desb);
} finally { await b.close(); if (srv) srv.kill(); }
