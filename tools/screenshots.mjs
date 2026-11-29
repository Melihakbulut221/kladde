// Store screenshots of www/ with example entries (illustration data, not anyone's real calendar).
// usage: node tools/screenshots.mjs http://127.0.0.1:8765
import puppeteer from "/Users/hasanmelihakbulut/Desktop/mini-alphachip-hafta-sonu-projesi/dc_power/hf_tools/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
import { mkdirSync } from "node:fs";
const base = process.argv[2] || "http://127.0.0.1:8765";
const chrome = "/Users/hasanmelihakbulut/Desktop/mini-alphachip-hafta-sonu-projesi/dc_power/hf_tools/cache/chrome/chrome-headless-shell/mac_arm-158.0.8127.88/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const pad = n => String(n).padStart(2, "0");
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const t = new Date(); const mon = new Date(t.getFullYear(), t.getMonth(), t.getDate() - ((t.getDay()+6)%7));
const d = i => ymd(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate()+i));
let n = 0; const E = (date, time, title, kind="termin", extra={}) => ({ id:"s"+(n++), date, time, end:"", title, kind, done:false, yearly:false, unsicher:false, source:"manuell", updated:0, ...extra });
const entries = [
  E(d(0),"08:30","Zahnarzt Dr. Weber"), E(d(0),"","Müll rausstellen (gelbe Tonne)","aufgabe",{done:true}), E(d(0),"17:00","Chorprobe St. Marien"),
  E(d(1),"10:00","Hausarzt, Blutwerte besprechen"), E(d(1),"19:00","Elternabend Klasse 4b"),
  E(d(2),"","Kfz-Versicherung kündigen","aufgabe"), E(d(2),"","Tante Inge","geburtstag",{yearly:true}),
  E(d(3),"15:00","Physiotherapie"), E(d(3),"","Rezept abholen, Apotheke","aufgabe"),
  E(d(4),"","Oma Gisela","geburtstag",{yearly:true}), E(d(4),"18:00","Stammtisch Bürgerverein"),
  E(d(5),"10:00","Wochenmarkt, Blumen holen"), E(d(5),"14:00","Fußball Jonas, Heimspiel"),
  E(d(6),"15:00","Kaffee bei Müllers"),
  E(d(8),"09:30","Bürgeramt: Personalausweis"), E(d(10),"","Steuererklärung abgeben","aufgabe"),
  E(d(12),"20:00","Theater: Der zerbrochne Krug"),
];
entries.find(e => e.title==="Physiotherapie").end = "16:00";
const note = { id:"notiz-week", date:d(0), time:"", end:"", title:"Adventskranz kaufen\nWeihnachtskarten schreiben", kind:"wochennotiz", done:false, yearly:false, unsicher:false, source:"manuell", updated:0 };
const sets = [
  { dir:"android-phone", w:360, h:640, s:3 },     // 1080x1920 (Google Play)
  { dir:"ios-6.9", w:440, h:956, s:3 },           // 1320x2868 (App Store iPhone 6.9")
  { dir:"ios-ipad-13", w:1032, h:1376, s:2 },     // 2064x2752 (App Store iPad 13")
];
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ["--hide-scrollbars"] });
for (const S of sets) {
  const out = `store/screenshots/${S.dir}`; mkdirSync(out, { recursive: true });
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
  await page.setViewport({ width: S.w, height: S.h, deviceScaleFactor: S.s, isMobile: S.w < 700, hasTouch: S.w < 700 });
  await page.evaluateOnNewDocument((es, nt) => {
    try { if (!sessionStorage.getItem("seeded")) { localStorage.setItem("kladde.entries", JSON.stringify(es.map(e => e.kind==="wochennotiz" ? nt : e))); localStorage.setItem("kladde.lastBackup", String(Date.now())); localStorage.setItem("kladde.land", JSON.stringify("NW")); sessionStorage.setItem("seeded","1"); } } catch {}
  }, entries.concat([note]), note);
  const shot = async name => { await new Promise(r => setTimeout(r, 400)); await page.screenshot({ path: `${out}/${name}.png` }); };
  await page.goto(base + "/", { waitUntil: "networkidle0" });
  // fix the week-note id to the real ISO week key
  await page.evaluate(() => { const es = JSON.parse(localStorage.getItem("kladde.entries")); const t = new Date(); const th = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())); const wd = th.getUTCDay()||7; th.setUTCDate(th.getUTCDate()+4-wd); const y = th.getUTCFullYear(); const w = Math.ceil(((th - Date.UTC(y,0,1))/864e5+1)/7);
    for (const e of es) if (e.kind==="wochennotiz") e.id = `notiz-${y}-W${String(w).padStart(2,"0")}`; localStorage.setItem("kladde.entries", JSON.stringify(es)); });
  await page.reload({ waitUntil: "networkidle0" });
  await shot("1-woche");
  await page.evaluate(() => { const sp = document.querySelector(".page.r"); window.scrollTo(0, sp.getBoundingClientRect().top + scrollY - 8); });
  await shot("2-woche-rechts");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.click("#scanBtn"); await page.click("#tText");
  await page.$eval("#scText", el => el.value = "Montag\n9.00 Zahnarzt Dr. Weber\nMüll rausstellen !\nDienstag\n19 Uhr Elternabend 4b\nMittwoch\nGeb. Tante Inge\n14.30 Friseur Salon Petra\nDonnerstag\nAuto TÜV !!");
  await page.click("#scGo"); await shot("3-scannen");
  await page.click("#scClose");
  await page.click("#vList"); await shot("4-uebersicht");
  await page.click("#expBtn"); await shot("5-export");
  await page.close();
}
await browser.close();
console.log("screenshots ok");
