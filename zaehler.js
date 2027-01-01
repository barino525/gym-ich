// Anonymer Nutzerzähler: Jedes Gerät mit Profil zählt höchstens einmal am Tag und einmal überhaupt. Gesendet wird nur "eins mehr", kein Name, keine Kennung, keine Werte
const COUNTHOST = "https://abacus.jasoncameron.dev", COUNTROOM = "gym-me-zaehler-q7m4", COUNTKEY = "gym-ich-zahl";
const countMark = () => { try { const x = JSON.parse(localStorage.getItem(COUNTKEY)); return isMap(x) ? x : {}; } catch (e) { return {}; } }, keepCount = x => { try { localStorage.setItem(COUNTKEY, JSON.stringify(x)); return true; } catch (e) { return false; } };
const countOff = () => countMark().off ?? navigator.globalPrivacyControl === true;
const countAsk = async (way, name) => { const r = await fetch(`${COUNTHOST}/${way}/${COUNTROOM}/${name}`, { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(8000) }); if (way === "get" && r.status === 404) return 0; if (!r.ok) throw 0; const n = (await r.json()).value; if (!Number.isFinite(n)) throw 0; return n; };
// Nur die echte Adresse zählt, Vorschau und Tests am Rechner nicht
const countHere = () => location.hostname === "barino525.github.io";
let countBusy = false;
const countMe = async () => { if (countBusy || state.hero == null || document.hidden || !countHere() || countOff()) return; const day = today(ctxNow()), x = countMark(); if (x.day === day && x.all) return; countBusy = true;
  // Erst merken, dann senden: lieber einmal zu wenig zählen als doppelt. Klappt das Merken nicht, wird gar nicht gezählt
  try { if (x.day !== day && keepCount({ ...countMark(), day })) await countAsk("hit", "tag-" + day); if (!x.all && keepCount({ ...countMark(), all: 1 })) await countAsk("hit", "geraete"); } catch (e) { /* ohne Netz zählt dieser Tag nicht */ } countBusy = false; };
document.addEventListener("visibilitychange", countMe); setInterval(countMe, 60000);
// Die Zahlen sieht nur, wer den ersten besonderen Charakter freigeschaltet hat
const countBoss = () => !!HEROES[OWN];
const countRows = () => `<h3>Nutzerzähler</h3><ul class="group">${countBoss() ? line_go("countShow", "Nutzerzahlen") : ""}${line_go("countFlip", "Anonym mitzählen", countOff() ? "aus" : "an")}</ul><p class="foot">Die App zählt einmal am Tag, dass sie benutzt wurde, über den kostenlosen Dienst Abacus. Gesendet werden kein Name und keine Trainingsdaten. Wie bei jeder Internetseite sieht der Dienst dabei deine Internetadresse. Antippen schaltet es an oder aus.</p>`;
const COUNTACTIONS = {
  countFlip() { const off = !countOff(); keepCount({ ...countMark(), off }); render(); toast(off ? "Du wirst nicht mehr mitgezählt" : "Du wirst anonym mitgezählt"); if (!off) countMe(); },
  async countShow() { if (!countBoss()) return; open(top_("Nutzerzahlen") + `<p class="gray" id="counts">Lädt …</p>`); const now = today(ctxNow()), days = [0, 1, 2, 3, 4, 5, 6].map(i => now - i).filter(d => d >= 20819); let n, all; try { [all, ...n] = await Promise.all([countAsk("get", "geraete"), ...days.map(d => countAsk("get", "tag-" + d))]); } catch (e) { if ($("#counts")) $("#counts").textContent = "Die Zahlen sind gerade nicht erreichbar. Versuch es später noch einmal."; return; }
    if (!$("#counts")) return; open(top_("Nutzerzahlen") + `<ul class="trail"><li><span class="grow"><strong>Geräte insgesamt</strong></span><strong class="num">${thousand(all)}</strong></li>${days.map((d, i) => `<li><span class="grow">${i === 0 ? "Heute" : i === 1 ? "Gestern" : sayDay(d, "de-DE", { weekday: "long", day: "numeric", month: "short" })}</span><span class="num">${thousand(n[i])}</span></li>`).join("")}</ul><p class="gray s">Gezählt wird ab dem 1. Januar 2027, jedes Gerät mit Profil einmal am Tag. Wer es ausschaltet oder offline trainiert, fehlt.</p>`); },
};
