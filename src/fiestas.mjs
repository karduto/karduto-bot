// fiestas.mjs — aviso del horario de fiestas 2026 (confirmado por Karduto el 21-12-2026):
//   24 y 31 de diciembre: hasta las 18:00 · 25 de diciembre y 1 de enero: cerrado · 26 de diciembre y 2 de enero (sábados): horario normal, 8:30 a 16:00.
// Un post diario (1080x1350) del 21-dic al 2-ene + historias (1080x1920). Son imágenes fijas (no dependen de la tasa).
import { page, logo, IMG, V, FONTS } from "./kardito.mjs";

const mo = (t) => `<span style="color:#FDBB4A">${t}</span>`;
const NAV = [["24", "JUE", "Nochebuena", "Hasta las 18:00", "corto"], ["25", "VIE", "Navidad", "Cerrado", "cerrado"], ["26", "SÁB", "", "8:30 a 16:00", "normal"]];
const FIN = [["31", "JUE", "Fin de año", "Hasta las 18:00", "corto"], ["1", "VIE", "Año Nuevo", "Cerrado", "cerrado"], ["2", "SÁB", "", "8:30 a 16:00", "normal"]];

// fecha → { k: kicker, t: título, pose, cap: primera parte del texto del post }
export const DIAS = {
  "2026-12-21": { k: "Anótalo 📌", t: `Horario de ${mo("fiestas")}`, pose: V("10-6-cuenta-regresiva"), cap: "📌 Anota nuestro horario de fiestas" },
  "2026-12-22": { k: "Semana de Navidad", t: `Envía ${mo("con tiempo")} esta Navidad`, pose: V("08-2-navidad-venezolana-opcional"), cap: "🎄 Esta Navidad, envía con tiempo" },
  "2026-12-23": { k: "Recordatorio", t: `Mañana cerramos ${mo("a las 18:00")}`, pose: V("10-6-cuenta-regresiva"), hoy: "24", man: true, cap: "⏰ Mañana, 24 de diciembre, atendemos hasta las 18:00" },
  "2026-12-24": { k: "¡Hoy es Nochebuena!", t: `Hoy atendemos ${mo("hasta las 18:00")}`, pose: V("10-6-cuenta-regresiva"), hoy: "24", cap: "🎄 Hoy, 24 de diciembre, atendemos hasta las 18:00" },
  "2026-12-25": { k: "¡Feliz Navidad!", t: `Hoy ${mo("no operamos")}`, pose: V("06-5-abrazo-a-la-distancia"), hoy: "25", cap: "🎄 ¡Feliz Navidad! Hoy, 25 de diciembre, no operamos" },
  "2026-12-26": { k: "Ya estamos atendiendo", t: `Hoy, ${mo("horario normal")}`, pose: V("02-3-abrimos-en-la-manana"), hoy: "26", cap: "☀️ Hoy sábado 26 atendemos en horario normal, de 8:30 a 16:00" },
  "2026-12-27": { k: "Se viene fin de año", t: `Horario de ${mo("fin de año")}`, pose: V("07-1-ano-nuevo"), fin: true, cap: "📌 Se viene fin de año: anota nuestro horario" },
  "2026-12-28": { k: "Última semana del año", t: `Cierra el año ${mo("con tiempo")}`, pose: V("07-1-ano-nuevo"), fin: true, cap: "✨ Última semana del año: anota nuestro horario" },
  "2026-12-29": { k: "Recordatorio", t: `Horario de ${mo("fin de año")}`, pose: V("10-6-cuenta-regresiva"), fin: true, cap: "📌 Recuerda nuestro horario de fin de año" },
  "2026-12-30": { k: "Recordatorio", t: `Mañana cerramos ${mo("a las 18:00")}`, pose: V("10-6-cuenta-regresiva"), fin: true, hoy: "31", man: true, cap: "⏰ Mañana, 31 de diciembre, atendemos hasta las 18:00" },
  "2026-12-31": { k: "¡Último día del año!", t: `Hoy atendemos ${mo("hasta las 18:00")}`, pose: V("10-6-cuenta-regresiva"), fin: true, hoy: "31", cap: "✨ Hoy, 31 de diciembre, atendemos hasta las 18:00" },
  "2027-01-01": { k: "¡Feliz 2027!", t: `Hoy ${mo("no operamos")}`, pose: V("07-1-ano-nuevo"), fin: true, hoy: "1", cap: "✨ ¡Feliz 2027! Hoy, 1 de enero, no operamos" },
  "2027-01-02": { k: "Ya estamos atendiendo", t: `Hoy, ${mo("horario normal")}`, pose: V("02-3-abrimos-en-la-manana"), fin: true, hoy: "2", cap: "☀️ Hoy sábado 2 de enero atendemos en horario normal, de 8:30 a 16:00" },
};

const COL = { corto: "#FDBB4A", cerrado: "#FF6B6B", normal: "#5BE39A" };
const fila = ([d, wd, nom, txt, tipo], hoy, big, marca = "HOY") => {
  const on = hoy === d, c = COL[tipo];
  return `<div style="display:flex;align-items:center;gap:${big ? 26 : 20}px;padding:${big ? 20 : 14}px ${big ? 26 : 20}px;border-radius:28px;${on ? `background:rgba(255,255,255,.95);color:#030357;box-shadow:0 16px 30px rgba(3,3,87,.35)` : "background:rgba(255,255,255,.08)"}">
    <div style="width:${big ? 104 : 70}px;text-align:center;flex:none"><div style="font-weight:700;font-size:${big ? 24 : 20}px;opacity:.8">${wd}</div><div class="h" style="font-size:${big ? 64 : 48}px;line-height:1">${d}</div></div>
    <div style="flex:1"><div style="font-weight:800;font-size:${big ? 40 : 29}px;white-space:nowrap;color:${on ? "#030357" : c}">${txt}</div>${nom ? `<div style="font-weight:600;font-size:${big ? 24 : 21}px;opacity:.75">${nom}</div>` : `<div style="font-weight:600;font-size:${big ? 24 : 21}px;opacity:.75">Horario normal</div>`}</div>
    ${on ? `<div style="font-weight:800;font-size:${big ? 22 : 16}px;background:#E0302B;color:#fff;border-radius:999px;padding:8px 18px">${marca}</div>` : ""}</div>`;
};
const bloque = (titulo, filas, hoy, big, marca) => `<div class="card" style="padding:${big ? 30 : 24}px;display:flex;flex-direction:column;gap:${big ? 14 : 10}px">
  <div style="font-weight:800;font-size:${big ? 30 : 26}px;letter-spacing:.08em;text-transform:uppercase;opacity:.9;padding-left:6px">${titulo}</div>${filas.map((r) => fila(r, hoy, big, marca)).join("")}</div>`;
// las dos semanas lado a lado (o solo fin de año, más grande, desde el 27)
const tabla = (s, big) => s.fin ? bloque("Fin de año", FIN, s.hoy, true, s.man ? "MAÑANA" : "HOY") : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">${bloque("Navidad", NAV, s.hoy, big, s.man ? "MAÑANA" : "HOY")}${bloque("Fin de año", FIN, s.hoy, big)}</div>`;
const luces = (y) => { const cols = ["#E0302B", "#FDBB4A", "#FFFFFF", "#2FBF71", "#56CBFF"]; let p = "", b = ""; for (let i = 0; i <= 12; i++) { const x = 90 * i, yy = y + (i % 2 ? 36 : 0); p += `${i ? "L" : "M"}${x},${yy} `; if (i) b += `<circle cx="${x}" cy="${yy + 14}" r="12" fill="${cols[i % 5]}"/>`; }
  return `<svg class="abs" style="left:0;top:0" width="1080" height="${y + 90}"><path d="${p}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/>${b}</svg>`; };

const CSS_FEED = `${FONTS}*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1350px;font-family:"Poppins","Arial",sans-serif;color:#fff;overflow:hidden;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(900px 700px at 12% 4%,#AE25FD 0%,rgba(174,37,253,0) 60%),linear-gradient(170deg,#3a2bf0 0%,#1a1496 45%,#030357 100%)}
.abs{position:absolute}.h{font-weight:800;letter-spacing:-.02em;line-height:1.04}.mascot{position:absolute;filter:drop-shadow(0 30px 40px rgba(3,3,87,.5))}
.card{background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.22);border-radius:40px}.foot{font-weight:600;color:rgba(255,255,255,.8)}`;
const pagina = (body) => `<!doctype html><html lang="es"><head><meta charset="UTF-8"><style>${CSS_FEED}</style></head><body><div class="bg"></div>${body}</body></html>`;

// Días con foto (Pexels, uso comercial sin atribución) en vez de Kardito. Feed e historias usan personas distintas.
// [archivo en assets/photos, posición del recorte]
const FOTO_POST = {
  "2026-12-22": ["fiestas_cena_arbol", "50% 40%"], "2026-12-24": ["fiestas_cena_velas", "50% 35%"], "2026-12-26": ["fiestas_padre_hija_arbol", "50% 30%"],
  "2026-12-28": ["fiestas_llegada_puerta", "50% 45%"], "2026-12-31": ["fiestas_pareja_brindis", "50% 30%"], "2027-01-02": ["fiestas_familia_bebe_celular", "50% 30%"],
};
const FOTO_STORY = {
  "2026-12-21": ["fiestas_mujer_llamada_arbol", "40% 30%"], "2026-12-23": ["fiestas_mujer_gorro_celular", "60% 35%"], "2026-12-25": ["fiestas_pareja_abrazo_arbol", "50% 30%"],
  "2026-12-27": ["fiestas_amigas_brindis_arbol", "50% 35%"], "2026-12-29": ["fiestas_brindis_fiesta", "50% 30%"], "2026-12-30": ["fiestas_familia_arbol", "50% 30%"],
  "2027-01-01": ["fiestas_padre_hija_abrazo", "50% 30%"],
};
const foto = ([f, pos], h, fade) => `<div class="abs" style="left:0;top:0;width:1080px;height:${h}px;background:url('assets/photos/${f}.jpg') ${pos}/cover no-repeat;-webkit-mask-image:linear-gradient(180deg,#000 ${fade}%,transparent 100%)"></div>
  <div class="abs" style="left:0;top:0;width:1080px;height:${h}px;background:linear-gradient(180deg,rgba(3,3,87,.5) 0%,rgba(3,3,87,0) 20%,rgba(3,3,87,0) 45%,rgba(3,3,87,.35) 75%,rgba(3,3,87,0) 100%)"></div>`;
export const conFoto = (date, kind) => !!(kind === "post" ? FOTO_POST : FOTO_STORY)[date];

export function post(date) {
  const s = DIAS[date];
  if (FOTO_POST[date]) return pagina(`${foto(FOTO_POST[date], 720, 45)}<img class="abs" src="assets/logos/iso-white.png" style="top:60px;left:64px;height:76px">
    <div class="abs" style="left:64px;top:${s.fin ? 360 : 400}px;font-weight:700;font-size:34px;color:#FDBB4A;text-shadow:0 2px 12px rgba(3,3,87,.6)">${s.k}</div>
    <div class="abs h" style="left:64px;top:${s.fin ? 408 : 448}px;width:950px;font-size:70px;text-shadow:0 4px 24px rgba(3,3,87,.6)">${s.t}</div>
    <div class="abs" style="left:64px;right:64px;top:${s.fin ? 580 : 640}px">${tabla(s, false)}</div>
    <div class="abs foot" style="left:64px;right:64px;bottom:96px;font-size:26px;color:#fff">Lo que ingreses fuera de horario se procesa el siguiente día operativo.</div>
    <div class="abs foot" style="left:64px;bottom:44px;font-size:24px">@karduto · karduto.com</div>`);
  return pagina(`${luces(26)}<img class="abs" src="assets/logos/iso-white.png" style="top:110px;left:64px;height:76px">
    <div class="abs" style="left:64px;top:220px;font-weight:700;font-size:34px;color:#FDBB4A">${s.k}</div>
    <div class="abs h" style="left:64px;top:270px;width:600px;font-size:${s.t.length > 60 ? 66 : 76}px">${s.t}</div>
    <img class="mascot" src="${IMG(s.pose)}" style="right:10px;top:120px;width:390px">
    <div class="abs" style="left:64px;right:64px;top:${s.fin ? 560 : 600}px">${tabla(s, false)}</div>
    <div class="abs foot" style="left:64px;right:64px;bottom:96px;font-size:26px;color:#fff">Lo que ingreses fuera de horario se procesa el siguiente día operativo.</div>
    <div class="abs foot" style="left:64px;bottom:44px;font-size:24px">@karduto · karduto.com</div>`);
}

export function story(date) {
  const s = DIAS[date];
  if (FOTO_STORY[date]) return page(`${foto(FOTO_STORY[date], 1000, 50)}${logo}
    <div class="abs" style="left:64px;top:700px;font-weight:700;font-size:42px;color:#FDBB4A;text-shadow:0 2px 12px rgba(3,3,87,.6)">${s.k}</div>
    <div class="abs h" style="left:64px;top:756px;width:950px;font-size:76px;text-shadow:0 4px 24px rgba(3,3,87,.6)">${s.t}</div>
    <div class="abs" style="left:64px;right:64px;top:${s.fin ? 960 : 1000}px">${tabla(s, s.fin)}</div>
    <div class="abs" style="left:0;right:0;top:${s.fin ? 1575 : 1470}px;text-align:center"><span class="btn" style="font-size:38px;padding:26px 46px">COTIZAR EN KARDUTO.COM</span></div>
    <div class="abs foot" style="left:90px;top:${s.fin ? 1705 : 1600}px;width:900px;font-size:26px;text-align:center">Lo que ingreses fuera de horario se procesa el siguiente día operativo</div>`);
  return page(`${luces(120)}${logo}
    <div class="abs" style="left:64px;top:380px;font-weight:700;font-size:42px;color:#FDBB4A">${s.k}</div>
    <div class="abs h" style="left:64px;top:440px;width:560px;font-size:72px">${s.t}</div>
    <img class="mascot" src="${IMG(s.pose)}" style="right:20px;top:330px;width:420px">
    <div class="abs" style="left:64px;right:64px;top:${s.fin ? 820 : 860}px">${tabla(s, !s.fin ? false : true)}</div>
    <div class="abs" style="left:0;right:0;top:${s.fin ? 1420 : 1330}px;text-align:center"><span class="btn" style="font-size:38px;padding:26px 46px">COTIZAR EN KARDUTO.COM</span></div>
    <div class="abs foot" style="left:90px;top:${s.fin ? 1550 : 1460}px;width:900px;font-size:26px;text-align:center">Lo que ingreses fuera de horario se procesa el siguiente día operativo</div>`);
}

export function caption(date) {
  const s = DIAS[date];
  const lineas = s.fin ? [] : ["Navidad 🎄", "• Jueves 24: hasta las 18:00", "• Viernes 25: no operamos", "• Sábado 26: horario normal, 8:30 a 16:00", ""];
  return [s.cap, "", ...lineas, "Fin de año ✨", "• Jueves 31: hasta las 18:00", "• Viernes 1 de enero: no operamos", "• Sábado 2 de enero: horario normal, 8:30 a 16:00", "",
    "Lo que ingreses fuera de horario se procesa el siguiente día operativo.", "Cotiza en karduto.com 💚", "", "#Karduto #Remesas #Navidad #FinDeAño"].join("\n");
}
