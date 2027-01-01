"use strict";
// ---------- Stille Helfer: Tipps, kleine Rechner und die Reihenfolge. Alles kommt aus den eigenen Einträgen, nichts muss zusätzlich eingetragen werden ----------
// Belege: Leichte Woche nach Bell 2023 (etwa 7 Tage, weniger Sätze). Eine ganz freie Woche kostete bei Coleman 2024 Kraft, deshalb nur bei Anzeichen und nie als Trainingsstopp.
// Aufwärmen mit 40 und 80 % des Trainingsgewichts nach Ribeiro 2020, die Wiederholungen haben wir festgelegt. Kraft hält etwa 3 Wochen Pause (Bosquet 2013, McMaster 2013)
// Wiederholungen oder Gewicht steigern wirkt ähnlich (Plotkin 2022). Übungen gezielt statt ständig wechseln (Kassiano 2022)
const EASY = 7, cleanEasy = (raw, now) => { const day = x => Number.isFinite(x) && x > now - 400 && x <= now ? Math.floor(x) : null; return isMap(raw) ? { d: day(raw.d), no: day(raw.no) } : { d: null, no: null }; };
const easyOn = now => state.easy?.d != null && now >= state.easy.d && now < state.easy.d + EASY, easyNear = now => state.easy?.d != null && now >= state.easy.d && now < state.easy.d + 21;
const spanOf = (list, now, n = 42) => { const l = (list ?? []).filter(x => x.d > now - n && x.d <= now); return l.length ? pointsOn(l) : []; };

// Stillstand: mindestens 5 Trainings über 3 Wochen, und die letzten zwei sind nicht stärker als die ersten zwei
const stuckOf = (key, now, trace = traceOf()) => { if (easyNear(now)) return null; const p = spanOf(trace[key], now); if (p.length < 5 || p.at(-1).d - p[0].d < 21 || now - p.at(-1).d > 14) return null; const top = l => Math.max(...l.map(x => x.v)); return top(p.slice(-2)) <= top(p.slice(0, 2)) * 1.01 ? { weeks: Math.floor((p.at(-1).d - p[0].d) / 7), p } : null; };
const swapsOf = key => waysOf(idOf(key)).map(v => keyOf(idOf(key), v)).filter(k => k !== key && !isOne(k) && (howFor(k)?.place ?? 0) >= (state.me.place ?? 0));
// Was bei Stillstand am ehesten hilft, je nachdem, wie die Sätze bisher aussahen
const helpFor = (key, now, s) => { const id = idOf(key), felt = s.p.slice(-4).map(x => x.x.q).filter(q => q != null), q = felt.length ? mean(felt) : null, first = Math.min(...Object.keys(state.days).map(Number).filter(d => d > now - 28 && state.days[d].some(b => b.done && b.mus)), now), sets = loadIn(id, now, 28) / Math.max(Math.min((now - first + 1) / 7, 4), 1), base = s.p.at(-1).x, other = swapsOf(key)[0];
  if (q != null && q >= 3) return { text: "Deine Sätze waren eher leicht. Geh näher ans Limit, bis nur noch 1 bis 2 Wiederholungen gehen würden." };
  if (q != null && q < 0.6 && base.kg) { const kg = roundKg(key, base.kg * 0.92); return { text: `Du bist jedes Mal ganz am Limit. Geh kurz auf ${sayKg(kg)} kg zurück und steigere dich sauber wieder hoch.`, load: { kg, r: base.r } }; }
  if (sets < goalOf(id)) return { text: `Mach einen Satz mehr. Im Schnitt sind es ${dec(sets)} pro Woche, dein Ziel sind ${goalOf(id)}.` };
  if (s.weeks >= 5 && other) return { text: `Wechsle für 4 bis 6 Wochen zu ${exOf(other)}.`, swap: other };
  return { text: "Versuch erst eine Wiederholung mehr pro Satz, danach mehr Gewicht." }; };

// Leichte Woche: nur wenn mehrere Übungen gleichzeitig schwächer werden, obwohl regelmäßig trainiert wurde
const tiredOf = ctx => { const now = today(ctx); if (easyNear(now) || state.easy?.no != null && now - state.easy.no < 14 || offOn(ctx, now)) return []; const gyms = lastDays(ctx, 28).filter(d => sportMin(ctx, d, true)); if (gyms.length < 6 || gyms.slice(1).some((d, i) => d - gyms[i] > 9)) return []; const trace = traceOf(), out = Object.keys(trace).filter(key => { const p = spanOf(trace[key], now); return p.length >= 4 && now - p.at(-1).d < 11 && Math.max(...p.slice(-2).map(x => x.v)) <= Math.max(...p.slice(0, -2).map(x => x.v)) * 0.97; }); return new Set(out.map(idOf)).size > 1 ? out : []; };
const easyCard = ctx => { const now = today(ctx); if (easyOn(now)) return `<div class="card easy"><h3 style="margin:0">Leichte Woche</h3><div class="big">Noch ${state.easy.d + EASY - now} ${state.easy.d + EASY - now === 1 ? "Tag" : "Tage"}</div><p class="gray s">Weniger Sätze, gleiches Gewicht. Hör auf, wenn noch 3 bis 4 Wiederholungen gehen würden.</p><button class="link s" data-a="easyEnd">Vorzeitig beenden</button></div>`; const l = tiredOf(ctx); return l.length ? `<div class="card easy"><h3 style="margin:0">Vorschlag: leichte Woche</h3><p class="s" style="margin:8px 0">${l.slice(0, 3).map(exOf).join(", ")} ${l.length > 1 ? "sind" : "ist"} zuletzt schwächer geworden. Das ist oft Müdigkeit. 7 Tage mit weniger Sätzen helfen beim Erholen, ganz pausieren musst du nicht.</p><div class="row"><button class="second wide grow" data-a="easyNo">Jetzt nicht</button><button class="second wide grow go" data-a="easyGo">Übernehmen</button></div></div>` : ""; };
const setsFor = (n, now) => easyOn(now) ? Math.max(Math.ceil(n / 2), 1) : n;

// ---------- Rechner ----------
// Runden auf das, was es im Studio wirklich gibt
const roundKg = (key, kg) => { const by = BARS.includes(key) ? 2.5 : kg < 10 ? 1 : sayCount(key) === "Gewicht einer Hantel" || sayCount(key) === "Beide Hanteln zusammen" ? 2 : 2.5, n = Math.max(Math.floor(kg / by + 0.001) * by, by); return BARS.includes(key) ? Math.max(n, 20) : n; };
// Aufwärmsätze nur für große Übungen und nur, solange der Muskel heute noch kalt ist
const HEAVY = ["chest", "chest_4", "chest_5", "chestup", "front", "quads", "quads_2", "quads_5", "hams_2", "hams_4", "lowback_2", "lats_2", "upback", "glutes"];
const isWarm = key => !!state.live?.log.some(x => x.key !== key && (idOf(x.key) === idOf(key) || (aidOf(x.key)[idOf(key)] ?? 0) >= 0.5));
const warmOf = (key, kg) => { if (!HEAVY.includes(key) || !kg || kg < (BARS.includes(key) ? 30 : 10) || isWarm(key)) return null; const out = [[0.4, 8], [0.8, 4]].map(([part, r]) => ({ kg: roundKg(key, kg * part), r })).filter((x, i, l) => x.kg < kg * 0.9 && (!i || x.kg > l[0].kg)); return out.length ? out : null; };
// Scheiben je Seite bei einer Stange mit 20 kg
const platesOf = (key, kg) => { if (!BARS.includes(key) || !(kg > 20)) return null; let left = Math.round((kg - 20) / 2 * 100) / 100; const out = []; for (const p of [25, 20, 15, 10, 5, 2.5, 1.25]) while (left >= p - 0.001) { out.push(p); left = Math.round((left - p) * 100) / 100; } return left > 0.01 ? null : out; };
const calcRows = (key, kg) => { const warm = warmOf(key, kg), disk = platesOf(key, kg), line = (a, b) => `<li><span class="gray">${a}</span><span class="grow num" style="text-align:right">${b}</span></li>`; return warm || disk ? `<ul class="trail s calc">${warm ? line("Aufwärmen", warm.map(x => `${x.r} x ${BARS.includes(key) && x.kg === 20 ? "leere Stange" : sayKg(x.kg) + " kg"}`).join(", dann ")) : ""}${disk ? line("Scheiben je Seite", disk.map(sayKg).join(" + ") + " kg") : ""}</ul>` : ""; };

// ---------- Tipp je Übung: das Wichtigste, höchstens einer ----------
const HARDER = { chest_2: "chestup_2", lowback_3: "lowback" };
const lastSet = (key, now, trace = traceOf()) => (trace[key] ?? []).filter(x => x.d <= now).at(-1) ?? null;
const tipFor = (key, now, trace = traceOf()) => {
  if (easyOn(now)) return { head: "Leichte Woche", text: "Weniger Sätze, gleiches Gewicht." };
  const last = lastSet(key, now, trace); if (!last) return null;
  const s = stuckOf(key, now, trace); if (s) return { head: `Seit ${s.weeks} Wochen gleich`, stuck: s, ...helpFor(key, now, s) };
  if (!last.kg && last.r >= 20 && (last.q ?? 2) > 0) { const k = HARDER[key], ok = k && (howFor(k)?.place ?? 0) >= (state.me.place ?? 0); return { head: "Zeit für mehr Widerstand", text: ok ? `${last.r} Wiederholungen sind viel. Probier ${exOf(k)}.` : `${last.r} Wiederholungen sind viel. Nimm Gewicht dazu oder senk langsamer ab.`, ...(ok ? { swap: k } : {}) }; }
  return null; };
// Das letzte Mal schlagen: eine Wiederholung mehr, wenn noch etwas ging
const beatRow = (key, now) => { const last = lastSet(key, now - 1); if (!last) return ""; const old = `${last.kg ? sayKg(last.kg) + " kg x " : ""}${last.r}${last.kg ? "" : " Wdh."}`, f = forecast(key, now); if (easyOn(now)) return `<p class="s beat">Letztes Mal <strong>${old}</strong>. Heute bewusst leichter.</p>`; if (f?.next) return `<p class="s beat">Letztes Mal <strong>${old}</strong></p>`; return `<p class="s beat">Letztes Mal <strong>${old}</strong>. Heute ${(last.q ?? 1) >= 1 ? `<strong class="plus">${last.r + 1} schaffen?</strong>` : "genauso, aber sauberer."}</p>`; };
const tipBox = (key, now) => { const t = tipFor(key, now); return t ? `<div class="note s"><strong>${t.head}</strong> ${t.text}${t.swap && form.sheet !== "live" ? `<button class="link s" data-a="ex" data-v="${t.swap}">${exOf(t.swap)} ansehen</button>` : ""}</div>` : ""; };
const tipLine = (key, now) => { if (easyOn(now) || forecast(key, now)?.next) return ""; const t = tipFor(key, now); return t ? `<span class="s look">${t.head}</span>` : ""; };
// Übungstausch: nur ein Vorschlag, und nur wenn sich eine Übung seit mindestens 3 Wochen nicht bewegt. Entscheiden muss man selbst
const cleanSwaps = (raw, now) => { const o = {}; if (isMap(raw)) for (const [key, x] of Object.entries(raw)) if (KEYS.includes(key) && isMap(x) && Number.isFinite(x.d) && x.d <= now && (x.to == null || KEYS.includes(x.to) && x.to !== key && idOf(x.to) === idOf(key))) o[key] = { to: x.to ?? null, d: Math.floor(x.d) }; return o; };
// Wer die alte Übung danach wieder macht, hat sich für sie entschieden: dann gilt der Tausch nicht mehr
const swapFor = key => { const s = state.swaps?.[key]; return s?.to && fits(s.to) && !((state.lifts[key]?.day ?? -1) > s.d) ? s.to : null; };
const swapTo = (key, now, trace) => { const id = idOf(key), hit = SPLIT[id]?.hit, same = k => !hit?.[key] || hit[key].every((x, i) => x < 1 || (hit[k]?.[i] ?? 0) >= 1), std = keyOf(id, PICKS[id]?.[1 + (state.me.place ?? 0)] ?? 0); return swapsOf(key).filter(k => same(k) && swapFor(k) == null && !stuckOf(k, now, trace)).sort((a, b) => (b === std) - (a === std) || (state.lifts[a]?.day ?? 0) - (state.lifts[b]?.day ?? 0))[0] ?? null; };
const swapIdea = now => { if (easyOn(now)) return null; const trace = traceOf(); return Object.keys(trace).map(key => { const s = state.swaps?.[key]; if (!PICKS[idOf(key)] || s && (s.to ? swapFor(key) : now - s.d < 28)) return null; const stuck = stuckOf(key, now, trace), to = stuck && swapTo(key, now, trace); return to ? { key, to, weeks: stuck.weeks } : null; }).filter(Boolean).sort((a, b) => b.weeks - a.weeks)[0] ?? null; };
const swapCard = ctx => { const now = today(ctx), x = tiredOf(ctx).length ? null : swapIdea(now); return x ? `<div class="card easy"><h3 style="margin:0">Vorschlag: Übung tauschen</h3><p class="s" style="margin:8px 0 12px"><strong>${exOf(x.key)}</strong>: seit ${x.weeks} Wochen kein Fortschritt. Diese Übung trainiert denselben Muskel:</p><div class="exlist"><button class="exrow" data-a="ex" data-v="${x.to}"><span class="pic">${picOf(x.to)}</span><span class="grow"><strong>${exOf(x.to)}</strong><span class="gray s">${partOf(x.to) || muscle(idOf(x.to)).name}</span></span>${icon("right")}</button></div><div class="row" style="margin-top:12px"><button class="second wide grow" data-a="swapNo" data-v="${x.key}">Behalten</button><button class="second wide grow go" data-a="swapGo" data-v="${x.key}" data-to="${x.to}">Tauschen</button></div></div>` : ""; };
const swapRow = key => { const l = swapsOf(key); return l.length ? `<h3>Gerät besetzt?</h3><p class="gray s" style="margin:-4px 0 8px">Trainiert denselben Muskel:</p><div class="exlist">${l.slice(0, 3).map(k => `<button class="exrow" data-a="ex" data-v="${k}"><span class="pic">${picOf(k)}</span><span class="grow"><strong>${exOf(k)}</strong>${partOf(k) ? `<span class="gray s">${partOf(k)}</span>` : ""}</span>${icon("right")}</button>`).join("")}</div>` : ""; };

// ---------- Reihenfolge ----------
// Jede Übung hat eine Last je Muskel: der Zielmuskel zählt ganz, Helfer anteilig. Gesucht ist die Folge, bei der sich benachbarte Übungen am wenigsten überschneiden.
// Dazu kommt: Helfer nicht vor der großen Übung ermüden (Soares 2016) und Wichtiges nach vorn, denn was zuerst kommt, wird am stärksten (Nunes 2021). Gegenspieler im Wechsel: Zhang 2025
const loadsOf = key => ({ ...aidOf(key), [idOf(key)]: 1 }), clash = (a, b) => { const x = loadsOf(a), y = loadsOf(b); return Object.keys(x).reduce((n, id) => n + x[id] * (y[id] ?? 0), 0); };
const NEXT = [1, 0.4, 0.2], ORDERS = new Map();
const PAIRS = new Map(), pairOf = (a, b) => { const k = a + ">" + b; let x = PAIRS.get(k); if (!x) PAIRS.set(k, x = [clash(a, b), (aidOf(b)[idOf(a)] ?? 0) * (HEAVY.includes(b) || FREE.includes(b) ? 2 : 0.8)]); return x; };
const costOf = (keys, before, first, weak) => { let n = 0; keys.forEach((k, i) => { for (let j = 0; j < i; j++) { const p = pairOf(keys[j], k); n += p[0] * (NEXT[i - j - 1] ?? 0.1) + (weak.has(keys[j]) ? 0 : p[1]); } before.forEach((x, j) => { n += pairOf(x, k)[0] * (NEXT[i + before.length - j - 1] ?? 0.1); }); n += i * (0.02 + (BIG.includes(idOf(k)) ? 0.16 : 0) + (HEAVY.includes(k) ? 0.06 : 0) + first[k]); }); return n; };
// before: schon gemachte Übungen. Bis 7 Übungen wird jede Folge verglichen, bei mehr wird schrittweise die beste genommen
const orderOf = (list, keyIn, before = [], first = () => 0) => { if (list.length < 2) return list; const by = Object.fromEntries(list.map(x => [keyIn(x), x])), keys = Object.keys(by), weak = new Set(keys.filter(k => isWeak(idOf(k)))), plus = Object.fromEntries(keys.map(k => [k, first(by[k])])), name = keys.slice().sort().join() + "|" + before.join() + "|" + keys.slice().sort().map(k => plus[k]).join() + "|" + weakOf().join(); if (keys.length !== list.length) return list; let best = ORDERS.get(name);
  if (!best) { let low = Infinity; const walk = (done, left) => { if (!left.length) { const c = costOf(done, before, plus, weak); if (c < low - 1e-9) { low = c; best = done; } return; } for (const k of left) walk([...done, k], left.filter(x => x !== k)); };
    if (keys.length < 7) walk([], keys.slice().sort()); else { best = keys.slice().sort(); low = costOf(best, before, plus, weak); for (let better = true; better;) { better = false; for (let i = 0; i < best.length; i++) for (let j = 0; j < best.length; j++) if (i !== j) { const t = best.slice(); t.splice(j, 0, ...t.splice(i, 1)); const c = costOf(t, before, plus, weak); if (c < low - 1e-9) { low = c; best = t; better = true; } } } }
    if (ORDERS.size > 200) ORDERS.clear(); ORDERS.set(name, best); }
  return best.map(k => by[k]); };
const NEEDS = { Fokus: 0.7, Muss: 0.12, Sollte: 0.04, Kann: 0 };

// ---------- Schwerpunkt: bis zu zwei Schwächen, die gezielt mehr bekommen ----------
// Mehr Sätze, aber in Stufen: erst etwa ein Fünftel mehr (Scarpelli 2020), nach zwei Wochen das volle Ziel. Bereich nach Schoenfeld 2017, Baz-Valle 2022 und Pelland 2024. Früh im Training: Simão 2012, Nunes 2021
const MAXWEAK = 2, cleanWeak = raw => [...new Set(Array.isArray(raw) ? raw : [])].filter(id => PICKS[id]).slice(0, MAXWEAK), weakOf = () => state.me.weak ?? [], isWeak = id => weakOf().includes(id);
const goalOf = id => { const base = goalSets(); if (!isWeak(id)) return base; const early = today(ctxNow()) - (state.me.since ?? 0) < 14; return base + (state.exp ? early ? 2 : 4 : early ? 1 : 3); };
const weakHint = () => { const l = [["press", "chest"], ["legs", "quads"], ["push", "chest"], ["plank", "abs"]].map(([id, mus]) => [mus, pointsFor(testOf(id), lastTest(id)), testOf(id)]).filter(x => x[1] != null).sort((a, b) => a[1] - b[1]); return l.length > 1 && l.at(-1)[1] - l[0][1] >= 20 && l[0][0] !== l.at(-1)[0] ? `Dein schwächster Test ist ${l[0][2].name}. Dazu passt: ${muscle(l[0][0]).name}.` : ""; };
const weakChips = me => REGIONS.map(([name, list]) => { const l = list.filter(id => PICKS[id] && PICKS[id][1 + (me.place ?? 0)] != null); return l.length ? `<div class="region"><span class="s gray">${name}</span><div class="chips tabs">${l.map(id => `<button class="chip" data-a="weak" data-v="${id}" aria-pressed="${(me.weak ?? []).includes(id)}">${muscle(id).name}</button>`).join("")}</div></div>` : ""; }).join("");
const weakSheet = () => { const h = weakHint(); keepScroll(() => open(top_("Dein Schwerpunkt") + `<p class="gray s" style="margin:8px 0 0">Welche Muskeln hängen hinterher? Wähl bis zu ${MAXWEAK}. Sie kommen früh im Training dran und bekommen mehr Sätze.</p>${h ? `<div class="note s">${h}</div>` : ""}${weakChips(form.me)}<button class="main" style="margin-top:20px" data-a="weakOk">Speichern</button>`)); };
const weakCard = () => { const l = weakOf(), day = today(ctxNow()) - (state.me.since ?? 0); return `<button class="card today" style="margin-top:12px" data-a="weakOpen"><span class="pic">${icon("gym")}</span><span class="grow"><span class="gray s">Dein Schwerpunkt</span><strong>${l.length ? l.map(id => muscle(id).name).join(" und ") : "Schwächen angeben"}</strong><span class="gray s">${!l.length ? "Die App fördert sie dann gezielt" : l.some(id => wayFor(id) == null) ? "Geht an diesem Ort nur teilweise" : day > 55 ? "Seit 8 Wochen dabei. Passt er noch?" : `${goalOf(l[0])} statt ${goalSets()} Sätze pro Woche`}</span></span>${icon("right")}</button>`; };
// Kleine Feier in der Zusammenfassung
const cheer = () => `<span class="stand cheerer" style="${backOf(state.ego)}">${mine(standOf(ctxNow()))}</span>`;

const TIPACTIONS = {
  weakOpen() { quiz = null; form = { sheet: "weak", me: { ...state.me, weak: [...weakOf()] } }; weakSheet(); },
  weak(d) { const me = quiz?.me ?? form.me, l = me.weak ?? []; if (!l.includes(d.v) && l.length >= MAXWEAK) return toast(`Höchstens ${MAXWEAK}, sonst ist es kein Schwerpunkt mehr`); me.weak = l.includes(d.v) ? l.filter(x => x !== d.v) : [...l, d.v]; if (quiz) showQuiz(); else weakSheet(); },
  weakOk() { keepMe({ ...form.me, kg: kgNow() ?? undefined }); save(); close(); render(); toast("Gespeichert"); },
  easyGo() { state.easy = { d: today(ctxNow()), no: null }; save(); render(); toast("Leichte Woche läuft"); },
  easyNo() { state.easy = { d: state.easy?.d ?? null, no: today(ctxNow()) }; save(); render(); },
  swapGo(d) { (state.swaps ??= {})[d.v] = { to: d.to, d: today(ctxNow()) }; save(); render(); toast(exOf(d.to) + " ist jetzt im Plan"); },
  swapNo(d) { (state.swaps ??= {})[d.v] = { to: null, d: today(ctxNow()) }; save(); render(); toast("Bleibt im Plan"); },
  easyEnd() { state.easy = { d: null, no: today(ctxNow()) }; save(); render(); toast("Beendet"); },
};
