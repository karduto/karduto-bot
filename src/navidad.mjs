// navidad.mjs — temporada de Navidad y fin de año con Kardito (copiada de lo que se hizo en SET el 03-12-2026, adaptada a Karduto).
// Se activa en config.json → navidad. Reemplaza 3 historias al día (franjas de las 8, 11 y 14 h) y el post de tasa del día (franja de las 9 h).
//   Diseños de historia: "calendario" (cuenta regresiva) · "centro" (título + Kardito grande) · fin de año usa "centro" con la cuenta regresiva al 2027.
// Reglas: sin promesas de velocidad ni comisión (eso es de SET); los horarios salen de info.mjs, y en los días especiales (24, 25, 31 y 1 de enero)
// el horario NO se muestra hasta que Karduto confirme cuál es (config.json → navidad.horarios = { "2026-12-24": "Hoy atendemos hasta las 14:00" }).
import { flag } from "./templates.mjs";
import { page, logo, IMG, V, f, spark, FONTS } from "./kardito.mjs";

const DIA = 86400000;
const utc = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
const faltanA = (date, mes, dia) => { const y = Number(date.slice(0, 4)); const t = Date.UTC(mes === 1 ? y + 1 : y, mes - 1, dia); return Math.round((t - utc(date)) / DIA); };
const mo = (t) => `<span style="color:#FDBB4A">${t}</span>`;
const ESPECIALES = ["2026-12-24", "2026-12-25", "2026-12-31", "2027-01-01"];

// fecha → [título, primera línea del texto del post]
export const CALENDARIO = {
  "2026-12-07": [`La tasa de ${mo("Navidad")}`, "Empieza la semana con la tasa de Navidad 🎄"],
  "2026-12-08": [`Que este año ${mo("nadie falte en la mesa")}`, "Que este año nadie falte en la mesa 🎄"],
  "2026-12-09": [`Un regalo que ${mo("llega a casa")}`, "El mejor regalo es el que llega a casa 🎁"],
  "2026-12-10": [`La emoción de lo que ${mo("viene de lejos")}`, "No hay emoción como abrir algo que viene de lejos 🎁"],
  "2026-12-11": [`El aguinaldo ${mo("también viaja")}`, "El aguinaldo también viaja: que llegue a los tuyos 🎄"],
  "2026-12-12": [`Navidad es ${mo("estar cerca")}`, "Navidad es estar cerca, aunque haya kilómetros de por medio 💚"],
  "2026-12-13": [`Domingo de ${mo("Navidad en familia")}`, "Domingo para estar en familia, aunque sea a distancia 🎄"],
  "2026-12-14": [`Lo mejor de diciembre ${mo("se comparte")}`, "Lo mejor de diciembre se comparte 🎁"],
  "2026-12-15": [`Tasas de ${mo("Navidad")}`, "Ya se siente la Navidad 🎄"],
  "2026-12-16": [`Ese abrazo ${mo("también se envía")}`, "Ese abrazo también se envía 💚"],
  "2026-12-17": [`Se acerca la ${mo("Nochebuena")}`, "Se acerca la Nochebuena: ¿ya está todo listo en casa? 🎄"],
  "2026-12-18": [`Que bajo el árbol ${mo("haya tranquilidad")}`, "Que bajo el árbol también haya tranquilidad 🎁"],
  "2026-12-19": [`Último sábado ${mo("antes de Navidad")}`, "Último sábado antes de Navidad 🎄"],
  "2026-12-20": [`Domingo antes de ${mo("Navidad")}`, "Último domingo antes de Navidad 🎄"],
  "2026-12-21": [`Semana de ${mo("Navidad")}`, "Llegó la semana de Navidad 🎄"],
  "2026-12-22": [`Para la cena de ${mo("Nochebuena")}`, "Para que en la cena de Nochebuena no falte nada 🎄"],
  "2026-12-23": [`Mañana es ${mo("Nochebuena")}`, "Mañana es Nochebuena 🎄"],
  "2026-12-24": [`¡Hoy es ${mo("Nochebuena")}!`, "¡Hoy es Nochebuena! 🎄"],
  "2026-12-26": [`Gracias por ${mo("este 2026")}`, "Gracias por acompañarnos este 2026 💚"],
  "2026-12-27": [`Un año más ${mo("cerca de los tuyos")}`, "Un año más cerca de los tuyos 💚"],
  "2026-12-28": [`Gracias por este año, ${mo("y por lo que viene")}`, "Cada envío de este año tuvo detrás a una familia. Gracias por confiar en nosotros 💚"],
  "2026-12-29": [`2027, ${mo("te esperamos con ganas")}`, "Al 2027 lo esperamos con ganas ✨"],
  "2026-12-30": [`Despedimos el año, ${mo("recibimos uno nuevo")}`, "Despedimos el año y recibimos uno nuevo, más cerca de los que queremos ✨"],
  "2026-12-31": [`Último día ${mo("del 2026")}`, "Último día del año. ¡Feliz 2027! ✨"],
};

// poses de Kardito por corredor (variantes de las hojas de Lovart). La del gorro navideño con hallaca es venezolana: solo para Venezuela.
const POSES_NAV = {
  BS: [V("08-2-navidad-venezolana-opcional"), V("06-5-abrazo-a-la-distancia"), V("01-3-en-proceso"), V("06-4-videollamada")],
  PE: [V("06-5-abrazo-a-la-distancia"), V("06-2-aterrizando"), V("01-3-en-proceso"), V("06-4-videollamada")],
  CO: [V("06-5-abrazo-a-la-distancia"), V("08-5-colombia-dia-de-las-velitas-7-de-diciembre"), V("06-2-aterrizando"), V("01-3-en-proceso")],
};
const POSES_FIN = [V("07-1-ano-nuevo"), V("03-4-la-mas-alta-de-24-horas"), V("06-5-abrazo-a-la-distancia")];
const poseDe = (date, code, fin, extra = 0) => { const n = Number(date.slice(8)) + extra; const L = fin ? POSES_FIN : POSES_NAV[code] ?? POSES_NAV.BS; return L[n % L.length]; };

// ───────── adornos SVG ─────────
const luces = (y) => { const cols = ["#E0302B", "#FDBB4A", "#FFFFFF", "#2FBF71", "#56CBFF"]; let p = "", b = ""; for (let i = 0; i <= 12; i++) { const x = (1080 / 12) * i, yy = y + (i % 2 ? 36 : 0); p += `${i ? "L" : "M"}${x},${yy} `; if (i) b += `<circle cx="${x}" cy="${yy + 14}" r="12" fill="${cols[i % 5]}"/>`; }
  return `<svg class="abs" style="left:0;top:0" width="1080" height="${y + 90}" viewBox="0 0 1080 ${y + 90}"><path d="${p}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/>${b}</svg>`; };
const copos = (n, H) => Array.from({ length: n }, (_, i) => `<div class="abs" style="left:${(i * 197) % 1040}px;top:${(i * 331) % H}px;width:${8 + (i % 4) * 5}px;height:${8 + (i % 4) * 5}px;border-radius:50%;background:#fff;opacity:${0.25 + (i % 4) * 0.12}"></div>`).join("");

// ───────── historias (1080x1920) ─────────
const ruta = (x) => `<div class="abs" style="left:64px;top:372px;display:flex;align-items:center;gap:22px">${flag(x.cor.flag, 76)}<span style="font-size:44px;font-weight:700">${x.cor.label}</span></div>`;
const pillTasa = `<div class="abs pill" style="right:64px;top:252px;padding:16px 30px;font-size:30px;letter-spacing:.1em"><span class="live"></span>TASA DEL DÍA</div>`;
const cta = (left, top) => `<div class="abs" style="left:${left}px;top:${top}px"><span class="btn" style="font-size:38px;padding:26px 46px">COTIZAR AHORA</span></div>`;
const pie = (x, nota, left, top, w, align = "left") => `<div class="abs foot" style="left:${left}px;top:${top}px;width:${w}px;font-size:22px;line-height:1.4;text-align:${align}">${x.disclaimer}${nota ? `<br><br><span style="font-size:26px;color:#fff">${nota}</span>` : ""}</div>`;
const tarjeta = (x, top, left = 64, right = 64) => { const got = f(x.cur * 10000), c = x.cor;
  return `<div class="abs card" style="left:${left}px;right:${right}px;top:${top}px;padding:34px 48px;display:flex;align-items:center;justify-content:space-between;gap:20px">
  <div><div style="font-size:30px;font-weight:600;opacity:.9">Si envías</div><div class="h hl" style="font-size:62px;margin-top:2px">10.000 CLP</div></div>
  <div style="font-size:60px;font-weight:800;color:#FDBB4A">→</div>
  <div style="text-align:right"><div style="font-size:30px;font-weight:600;opacity:.9">tu contacto recibe</div><div class="h" style="font-size:${got.length > 9 ? 56 : 72}px;margin-top:2px">${got} <span style="font-size:36px">${c.unit}</span></div></div></div>`; };
const calendario = (n, texto, left, top) => `<div class="abs" style="left:${left}px;top:${top}px;width:400px;background:#fff;border-radius:36px;overflow:hidden;box-shadow:0 30px 50px rgba(3,3,87,.45);color:#030357;text-align:center">
  <div style="background:#E0302B;color:#fff;font-weight:800;font-size:36px;padding:14px 0;letter-spacing:.04em">FALTAN</div>
  <div class="h" style="font-size:170px;line-height:1;margin-top:12px">${n}</div><div style="font-weight:700;font-size:34px;padding:0 20px 28px">${texto}</div></div>`;

function historia(layout, x, ctx) {
  const { date, fin, nota } = ctx; const code = ctx.code;
  const n = fin ? faltanA(date, 1, 1) : faltanA(date, 12, 25), cuando = fin ? "días para el 2027" : "días para Navidad";
  const pose = poseDe(date, code, fin, ctx.pos ?? 0);
  const tit = ctx.titulo;
  if (layout === "calendario" && n >= 0) return page(`${luces(120)}${copos(14, 1900)}${logo}${pillTasa}${ruta(x)}
    ${calendario(n, cuando, 64, 480)}
    <img class="mascot" src="${IMG(pose)}" style="right:24px;top:430px;width:560px">
    ${tarjeta(x, 1040)}${cta(64, 1330)}${pie(x, nota, 64, 1470, 520)}
    <div class="abs foot" style="left:64px;top:1770px;font-size:28px">@karduto · karduto.com</div>`);
  const chip = fin && n >= 0 ? `<div class="abs" style="left:0;right:0;top:690px;text-align:center"><span class="pill" style="padding:12px 28px;font-size:30px;background:rgba(253,187,74,.2);border-color:#FDBB4A;color:#FDBB4A">Faltan ${n} días para el 2027</span></div>` : "";
  return page(`${luces(120)}${copos(14, 1900)}${logo}${pillTasa}${ruta(x)}
    <div class="abs h" style="left:64px;right:64px;top:480px;font-size:84px;text-align:center">${tit}</div>
    <img class="mascot" src="${IMG(pose)}" style="left:270px;top:780px;width:540px">
    ${chip}${tarjeta(x, 1280)}<div class="abs" style="left:0;right:0;top:1520px;text-align:center"><span class="btn" style="font-size:38px;padding:26px 46px">COTIZAR AHORA</span></div>
    ${pie(x, nota, 90, 1650, 900, "center")}<div class="abs foot" style="left:90px;top:1810px;width:900px;font-size:28px;text-align:center">@karduto · karduto.com</div>`);
}

// ───────── post de tasa del día (1080x1350) ─────────
const CSS_FEED = `${FONTS}*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1350px;font-family:"Poppins","Arial",sans-serif;color:#fff;overflow:hidden;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(900px 700px at 12% 4%,#AE25FD 0%,rgba(174,37,253,0) 60%),linear-gradient(170deg,#3a2bf0 0%,#1a1496 45%,#030357 100%)}
.abs{position:absolute}.h{font-weight:800;letter-spacing:-.02em;line-height:1.04}.hl{color:#FDBB4A}.mascot{position:absolute;filter:drop-shadow(0 30px 40px rgba(3,3,87,.5))}
.card{background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.22);border-radius:44px}.foot{font-weight:600;color:rgba(255,255,255,.8)}
.btn{display:inline-block;background:#FDBB4A;color:#030357;font-weight:800;border-radius:999px;white-space:nowrap}`;
const pagina = (body) => `<!doctype html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080,height=1350"><style>${CSS_FEED}</style></head><body><div class="bg"></div>${body}</body></html>`;
const LOGO = `<img class="abs" src="assets/logos/iso-white.png" style="top:64px;left:64px;height:88px">`;

function postTasa(x, ctx) {
  const { date, fin, titulo } = ctx; const c = x.cor, got = f(x.cur * 10000);
  const n = fin ? faltanA(date, 1, 1) : faltanA(date, 12, 25);
  const mini = n >= 0 && n <= 30 ? `<div class="abs" style="right:64px;top:64px;background:#fff;color:#030357;border-radius:24px;padding:10px 26px;text-align:center;box-shadow:0 14px 30px rgba(3,3,87,.4)"><div style="font-weight:800;font-size:22px;color:#E0302B">FALTAN</div><div class="h" style="font-size:64px">${n}</div><div style="font-weight:700;font-size:20px">${fin ? "para el 2027" : "para Navidad"}</div></div>` : "";
  return pagina(`${luces(26)}${copos(10, 1300)}${LOGO}${mini}
    <div class="abs h" style="left:64px;top:210px;width:560px;font-size:80px">${titulo}</div>
    <img class="mascot" src="${IMG(poseDe(date, c.flag === "VE" ? "BS" : c.flag === "PE" ? "PE" : "CO", fin, 1))}" style="right:4px;bottom:70px;width:540px">
    <div class="abs card" style="left:64px;top:620px;width:580px;padding:36px 40px">
      <div style="display:flex;align-items:center;gap:16px">${flag(c.flag, 56)}<span style="font-weight:700;font-size:28px;letter-spacing:.06em;text-transform:uppercase">${c.label}</span></div>
      <div style="font-size:32px;font-weight:600;margin-top:14px;opacity:.92">Si envías <b>10.000 CLP</b>, tu contacto recibe</div>
      <div class="h" style="font-size:${got.length > 9 ? 66 : 82}px;margin-top:4px">${got} <span style="font-size:38px">${c.unit}</span></div>
      <div style="margin-top:10px">${spark(x.rates, 500, 90)}</div>
      <div style="font-size:20px;font-weight:500;margin-top:8px;opacity:.8;line-height:1.35">${x.disclaimer}</div></div>
    <div class="abs foot" style="left:64px;bottom:44px;font-size:26px">@karduto · karduto.com</div>`);
}
const lineaPost = (linea, base) => `${linea}\n\n${base.split("\n").slice(1).join("\n").trimStart()}`;

// ───────── saludos del 24 y del 31 (1080x1350; se programan aparte, a las 12:00) ─────────
export function saludo(tipo) {
  const nav = tipo === "navidad";
  return pagina(`${luces(26)}${copos(12, 1300)}${LOGO}
    <div class="abs h" style="left:64px;top:230px;width:940px;font-size:112px">${nav ? `¡Feliz ${mo("Navidad")}!` : `¡Feliz ${mo("2027")}!`}</div>
    <div class="abs" style="left:64px;top:520px;width:520px;font-size:36px;font-weight:600;line-height:1.35">${nav ? "Para los que celebran lejos y para los que esperan en casa. Gracias por confiarnos lo más importante: tu familia." : "Gracias por cada envío de este año: detrás de cada uno había una familia. Al que viene lo esperamos con ganas, y que nos encuentre más cerca de los que queremos."}</div>
    <div class="abs foot" style="left:64px;top:1020px;font-size:30px">— El equipo de Karduto</div>
    <img class="mascot" src="${IMG(nav ? V("06-5-abrazo-a-la-distancia") : V("07-1-ano-nuevo"))}" style="right:0;bottom:70px;width:560px">
    <div class="abs foot" style="left:64px;bottom:44px;font-size:26px">@karduto · karduto.com</div>`);
}

// ───────── lo que cambia cada día ─────────
// devuelve { stories: { hora: (x) => html }, feed: (x) => html | null, linea, etiqueta, note } o null si no es temporada
export function temporada(date, cfg) {
  if (!cfg?.activa || date < cfg.desde || date > cfg.hasta) return null;
  const fin = Number(date.slice(8)) >= 26 && date.slice(5, 7) === "12";
  let idx = 0; for (let u = utc(cfg.desde); u < utc(date); u += DIA) idx++;
  const alt = idx % 2 === 0;
  const cal = cfg.posts === false ? null : CALENDARIO[date];
  const horario = cfg.horarios?.[date];
  const especial = ESPECIALES.includes(date);
  const nota = horario === undefined && especial ? "" : undefined; // undefined = se usa x.note (ya trae el horario especial según la hora); "" = sin línea de horario
  const titulos = ["Esta Navidad, que llegue a casa", "Tu aguinaldo viaja contigo", "Un abrazo que llega a casa", "Desde Chile, con cariño"];
  const hist = (layout, pos) => (x) => historia(layout, x, { date, fin, code: x.cor.flag === "VE" ? "BS" : x.cor.flag, nota: nota === undefined ? x.note : nota, pos,
    titulo: (cal && cal[0]) ?? titulos[(Number(date.slice(8)) + pos) % titulos.length] });
  const stories = cfg.historias === false ? {} : fin ? { 8: hist("centro", 0), 11: hist("centro", 1), 14: hist("centro", 2) }
    : { 8: hist(alt ? "calendario" : "centro", 0), 11: hist(alt ? "centro" : "calendario", 1), 14: hist(alt ? "calendario" : "centro", 2) };
  const feed = cal ? (x) => postTasa({ ...x, note: nota === undefined ? x.note : nota }, { date, fin, titulo: cal[0] }) : null;
  return { stories, feed, linea: cal?.[1], lineaPost, etiqueta: `${fin ? "fin de año" : "Navidad"} con Kardito`, especial, horarioPendiente: especial && horario === undefined };
}
