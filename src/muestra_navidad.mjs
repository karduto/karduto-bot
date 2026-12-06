// muestra_navidad.mjs — genera una muestra de la temporada (no publica nada): node src/muestra_navidad.mjs [fecha ...]
import { getSeries } from "./data.mjs";
import { CORRIDORS, feedCaption } from "./templates.mjs";
import { temporada, saludo } from "./navidad.mjs";
import { renderPage, closeBrowser } from "./render.mjs";
import fs from "node:fs";
const cfg = JSON.parse(fs.readFileSync("config.json", "utf8"));
const fechas = process.argv.slice(2).length ? process.argv.slice(2) : ["2026-12-07", "2026-12-08", "2026-12-11", "2026-12-14", "2026-12-24", "2026-12-28"];
const S = {}; for (const k of ["BS", "PE", "CO"]) S[k] = await getSeries(CORRIDORS[k].from, CORRIDORS[k].to);
const ctx = (k) => ({ ...S[k], cor: CORRIDORS[k], note: "Hoy atendemos hasta las 20:00", disclaimer: `Tasa del momento de publicación (${S[k].hh}). Se actualiza automáticamente en tiempo real: la tasa real es la que ves en karduto.com.` });
fs.mkdirSync("muestra_navidad", { recursive: true });
for (const d of fechas) {
  const t = temporada(d, cfg.navidad); if (!t) { console.log("fuera de temporada", d); continue; }
  for (const [h, k] of [[8, "BS"], [11, "BS"], [14, "CO"]]) await renderPage(t.stories[h](ctx(k)), { width: 1080, height: 1920, out: `muestra_navidad/${d}_${h}_${k}.jpg` });
  if (t.feed) await renderPage(t.feed(ctx("BS")), { width: 1080, height: 1350, out: `muestra_navidad/${d}_feed.jpg` });
  console.log("ok", d, t.etiqueta, t.horarioPendiente ? "(horario pendiente)" : "");
}
await renderPage(saludo("navidad"), { width: 1080, height: 1350, out: "muestra_navidad/saludo_24dic.jpg" });
await renderPage(saludo("fin"), { width: 1080, height: 1350, out: "muestra_navidad/saludo_31dic.jpg" });
await closeBrowser();
