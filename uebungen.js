"use strict";
// ---------- Übungen: Kürzel, Name, Muskel mit Fassung, wo es geht (0 nur Studio, 1 auch Hanteln, 2 überall), Schritte, häufigster Fehler ----------
const PLACES = ["Fitnessstudio", "Zuhause mit Hanteln", "Ohne Geräte"];
const EXERCISES = [
  ["bench", "Bankdrücken", "chest", 0, ["Füße fest auf den Boden, Schulterblätter zusammen", "Stange langsam bis zur Brust senken", "Kraftvoll nach oben drücken"], "Die Stange von der Brust abprallen lassen"],
  ["chestpress", "Brustpresse im Sitzen", "chest_4", 0, ["Griffe auf Höhe der Brustmitte einstellen", "Rücken und Kopf ans Polster, Schultern tief", "Nach vorn drücken, langsam zurück"], "Die Schultern nach vorn oder zu den Ohren ziehen"],
  ["incline", "Schrägbankdrücken", "chestup", 0, ["Bank auf etwa 30 Grad stellen", "Gewicht zur oberen Brust senken", "Gerade nach oben drücken"], "Die Bank zu steil stellen, dann arbeitet vor allem die Schulter"],
  ["pushup", "Liegestütze", "chest_2", 2, ["Hände etwas breiter als die Schultern", "Körper bleibt gerade wie ein Brett", "Brust fast bis zum Boden, dann hoch"], "Die Hüfte hängt durch. Zu schwer? Dann auf den Knien"],
  ["fly", "Butterfly am Kabel", "chest_3", 0, ["Einen Schritt vor die Kabel stellen", "Arme leicht gebeugt weit öffnen", "Hände vor der Brust zusammenführen"], "Zu viel Gewicht, dann wird es ein Drücken"],
  ["pullup", "Klimmzüge", "lats", 1, ["Stange etwas breiter als die Schultern greifen", "Brust zur Stange ziehen", "Langsam ganz ablassen"], "Schwung holen. Klappt noch keiner? Hochsteigen und langsam ablassen. Zu Hause brauchst du eine feste Türstange"],
  ["pulldown", "Latzug", "lats_2", 0, ["Knie unter das Polster, Brust raus", "Stange zur oberen Brust ziehen", "Langsam wieder hochlassen"], "Weit nach hinten lehnen und reißen"],
  ["row", "Rudern", "upback", 0, ["Aufrecht sitzen, Arme lang", "Griff zum Bauch ziehen, Schulterblätter zusammen", "Langsam nach vorn lassen"], "Mit dem Oberkörper Schwung holen"],
  ["deadlift", "Kreuzheben", "lowback_2", 0, ["Stange dicht an die Schienbeine", "Rücken gerade, Bauch fest", "Mit den Beinen hochdrücken, bis du stehst"], "Der Rücken wird rund. Dann ist es zu schwer"],
  ["back", "Rückenstrecker", "lowback", 0, ["Hüfte liegt auf dem Polster", "Oberkörper mit geradem Rücken senken", "Hochkommen, bis der Körper gerade ist"], "Oben ins Hohlkreuz gehen"],
  ["press", "Schulterdrücken", "front", 1, ["Aufrecht sitzen, Bauch fest", "Gewicht auf Schulterhöhe", "Nach oben drücken, langsam senken"], "Ins Hohlkreuz fallen"],
  ["lateral", "Seitheben", "side", 1, ["Leichte Hanteln, Arme fast gestreckt", "Seitlich bis Schulterhöhe heben", "Langsam ablassen"], "Zu schwer und mit Schwung"],
  ["reverse", "Reverse Flys", "rear", 1, ["Arme vor dir, leicht gebeugt", "Weit nach hinten öffnen", "Langsam zurück"], "Die Schultern zu den Ohren ziehen"],
  ["curl", "Curls", "biceps", 1, ["Ellenbogen bleiben am Körper", "Gewicht zur Schulter beugen", "Langsam ganz strecken"], "Mit dem Rücken mitschwingen"],
  ["overhead", "Trizepsstrecken über Kopf", "triceps_2", 1, ["Gewicht mit beiden Händen über den Kopf", "Hinter dem Kopf tief senken", "Arme wieder strecken"], "Die Ellenbogen weit nach außen drehen"],
  ["pushdown", "Trizepsdrücken am Kabel", "triceps", 0, ["Ellenbogen fest am Körper", "Griff nach unten drücken", "Langsam hochlassen"], "Die Ellenbogen wandern nach vorn"],
  ["squat", "Kniebeugen", "quads", 0, ["Füße schulterbreit, Zehen leicht nach außen", "Hüfte nach hinten und tief runter", "Über den ganzen Fuß hochdrücken"], "Die Knie fallen nach innen. Schwere Sätze nur mit Ablage"],
  ["legpress", "Beinpresse", "quads_2", 0, ["Füße mittig, schulterbreit", "Langsam tief beugen, Po bleibt liegen", "Hochdrücken, Knie nicht durchstrecken"], "Der untere Rücken rollt sich ein"],
  ["rdl", "Rumänisches Kreuzheben", "hams_2", 0, ["Knie leicht gebeugt lassen", "Hüfte nach hinten schieben, Rücken gerade", "Bei Zug in den Beinen hinten wieder hoch"], "In die Knie gehen statt die Hüfte zu schieben"],
  ["legcurl", "Beinbeuger", "hams", 0, ["Knie auf Höhe der Drehachse", "Fersen nach hinten ziehen", "Langsam ganz strecken"], "Das Gewicht zurückfallen lassen"],
  ["thrust", "Hip Thrusts", "glutes", 0, ["Schulterblätter auf die Bank", "Hüfte hoch, bis der Körper gerade ist", "Oben kurz anspannen"], "Ins Hohlkreuz drücken statt den Po anzuspannen"],
  ["calf", "Wadenheben", "calves", 2, ["Fußballen auf eine Stufe", "Fersen tief sinken lassen", "Hoch auf die Zehenspitzen"], "Zu schnell und nur halb"],
  ["crunch", "Crunches", "abs", 2, ["Beine anstellen, Hände an den Kopf", "Oberkörper Stück für Stück einrollen", "Langsam ablegen"], "Am Kopf ziehen"],
  ["legraise", "Beinheben im Liegen", "abs_2", 2, ["Rücken flach auf den Boden", "Beine anheben, am Ende das Becken leicht einrollen", "Langsam senken, ohne abzulegen"], "Der untere Rücken hebt ab. Dann Knie beugen"],
  ["inclinecurl", "Schrägbankcurls", "biceps_2", 0, ["Bank auf etwa 60 Grad, Rücken anlehnen", "Arme hinter dem Körper lang hängen lassen", "Hanteln beugen, Oberarm bleibt hinten"], "Die Ellenbogen wandern nach vorn, dann fehlt die Dehnung"],
  ["preacher", "Scottcurls", "biceps_3", 0, ["Oberarme ganz aufs Polster legen", "Gewicht langsam senken, fast bis zum Strecken", "Zur Schulter beugen"], "Unten fallen lassen. Das belastet den Ellenbogen"],
  ["packcurl", "Rucksack-Curls", "biceps_4", 2, ["Rucksack füllen, am Griff oben fassen", "Ellenbogen bleiben am Körper", "Beugen, langsam ganz strecken"], "Mit dem Rücken mitschwingen"],
  ["legext", "Beinstrecker", "quads_3", 0, ["Knie auf Höhe der Drehachse", "Lehne etwas nach hinten, Rücken anlehnen", "Beine strecken, langsam senken"], "Mit Schwung nach oben treten"],
  ["lunge", "Ausfallschritte", "quads_4", 2, ["Weiter Schritt nach vorn", "Senkrecht nach unten, hinteres Knie fast am Boden", "Über den vorderen Fuß hochdrücken"], "Das vordere Knie fällt nach innen"],
  ["slide", "Beinbeuger mit Handtuch", "hams_3", 2, ["Auf den Rücken, Fersen auf ein Handtuch auf glattem Boden", "Hüfte hoch und Füße langsam wegschieben", "Fersen wieder heranziehen"], "Die Hüfte sinkt ab. Zu schwer? Nur langsam wegschieben"],
  ["floorpress", "Bodendrücken mit Hanteln", "chest_5", 1, ["Auf den Rücken, Beine anstellen", "Hanteln senken, bis die Oberarme den Boden berühren", "Gerade nach oben drücken"], "Die Ellenbogen auf den Boden knallen"],
  ["highpush", "Liegestütze, Füße erhöht", "chestup_2", 2, ["Füße auf eine feste Stufe oder ein Sofa", "Körper bleibt gerade wie ein Brett", "Brust fast bis zum Boden, dann hoch"], "Die Hüfte hängt durch"],
  ["pike", "Pike-Liegestütze", "front_2", 2, ["Hüfte hoch, der Körper bildet ein Dreieck", "Kopf langsam vor die Hände senken", "Wieder hochdrücken"], "Die Hüfte sinkt, dann wird es ein normaler Liegestütz"],
  ["narrow", "Enge Liegestütze", "triceps_3", 2, ["Hände unter die Schultern, etwas enger", "Ellenbogen dicht am Körper senken", "Hochdrücken, bis die Arme gestreckt sind"], "Die Ellenbogen gehen nach außen. Zu schwer? Dann auf den Knien"],
  ["packrow", "Rudern mit Rucksack", "upback_2", 2, ["Rucksack füllen, Oberkörper weit vorbeugen", "Rücken gerade, Rucksack zum Bauch ziehen", "Langsam ablassen"], "Der Rücken wird rund"],
  ["yraise", "Y-Heben im Liegen", "rear_2", 2, ["Auf den Bauch, Arme schräg nach vorn wie ein Y", "Arme mit den Daumen nach oben anheben", "Kurz halten, langsam senken"], "Den Kopf in den Nacken legen"],
  ["floorback", "Rückenstrecker am Boden", "lowback_3", 2, ["Auf den Bauch, Arme nach vorn", "Arme, Brust und Beine leicht anheben", "2 Sekunden halten, langsam senken"], "Zu hoch und mit Schwung"],
  ["goblet", "Kniebeugen mit Hantel oder Rucksack", "quads_5", 2, ["Hantel oder Rucksack vor die Brust, geht auch ohne", "Hüfte nach hinten und tief runter", "Über den ganzen Fuß hochdrücken"], "Die Knie fallen nach innen"],
  ["handrdl", "Rumänisches Kreuzheben mit Hanteln", "hams_4", 1, ["Hanteln dicht vor den Beinen, Knie leicht gebeugt", "Hüfte nach hinten schieben, Rücken gerade", "Bei Zug in den Beinen hinten wieder hoch"], "In die Knie gehen statt die Hüfte zu schieben"],
  ["bridge", "Beckenheben am Boden", "glutes_2", 2, ["Auf den Rücken, Füße nah am Gesäß", "Hüfte hoch, bis der Körper gerade ist", "Oben kurz anspannen. Zu leicht? Dann mit einem Bein"], "Ins Hohlkreuz drücken statt den Po anzuspannen"],
].map(([id, name, key, place, steps, slip]) => ({ id, name, key, place, steps, slip }));
const exFor = key => EXERCISES.find(x => x.key === key);

// ---------- Bewegungsbilder: eigene Figur aus Gelenken, zwei Haltungen, die ineinander übergehen ----------
// Seitlich: h Hüfte, t Rumpfwinkel, w Hand (oder arm Winkel, near neben der Schulter), a Knöchel (oder leg Winkel). 0 Grad ist rechts, 90 unten
// Von vorn: y Schulterhöhe, e Ellenbogen, w Hand, n Knie, a Knöchel, jeweils eine Seite
const STAND = { h: [58, 43], t: -90, a: [57, 83] }, SEAT = { h: [54, 66], t: -90, a: [76, 83] }, FRONT = { y: 20, hip: 46, n: [6.5, 65], a: [7, 83] }, SIT = { y: 38, hip: 63, n: [13, 65], a: [12, 83] };
const MOVES = {
  bench: { m: "chest", p: "bar", s: [["r", 30, 58, 52, 4], ["r", 38, 62, 3, 24], ["r", 72, 62, 3, 24]], a: { h: [72, 53], t: 180, w: [47, 27], a: [92, 83] }, b: { w: [53, 45] } },
  chestpress: { m: "chest", p: "lever", s: [["r", 34, 71, 30, 4], ["l", 41, 34, 45, 70, 4], ["r", 46, 74, 3, 12]], a: { h: [51, 65], t: -98, w: [59, 45], a: [74, 83] }, b: { w: [73, 43] } },
  incline: { m: "chest", p: "bar", s: [["l", 34, 45, 62, 66, 4], ["l", 62, 68, 78, 68, 4], ["r", 64, 68, 3, 18]], a: { h: [66, 61], t: 215, w: [48, 20], a: [90, 83] }, b: { w: [54, 38] } },
  pushup: { m: "chest", a: { h: [55.6, 66.3], t: -20, w: [82, 83], a: [18, 80] }, b: { h: [57.7, 75.2], t: -7 } },
  fly: { m: "chest", f: 1, p: "cables", a: { ...FRONT, e: [22, 24], w: [34, 20] }, b: { e: [17, 29], w: [3, 28] } },
  pullup: { m: "lats", f: 1, s: [["r", 28, 7, 64, 3]], a: { y: 35, hip: 60, n: [5, 72], a: [4, 85], e: [16, 23], w: [20, 9] }, b: { y: 15, hip: 41, n: [6, 55], a: [4, 67], e: [23, 22.5] } },
  pulldown: { m: "lats", f: 1, p: "lat", s: [["r", 40, 66, 40, 4]], a: { ...SIT, e: [16, 25], w: [21, 13] }, b: { e: [23, 47], w: [21, 35] } },
  row: { m: "back", p: "cable", c: [116, 52], s: [["r", 26, 71, 32, 4], ["r", 40, 74, 3, 12], ["l", 77, 64, 82, 82, 3]], a: { h: [40, 66], t: -74, w: [72, 50], a: [74, 74] }, b: { t: -96, w: [51, 55] } },
  deadlift: { m: "lowback", p: "bar", r: 11, a: { h: [45, 58], t: -36, w: [65, 70], a: [57, 83] }, b: { h: [57, 43], t: -89, w: [62, 43] } },
  back: { m: "lowback", s: [["l", 46, 60, 58, 56, 5], ["l", 50, 62, 44, 86, 3], ["l", 14, 82, 28, 86, 3]], a: { h: [52, 52], t: 40, arm: [190, -18], a: [22, 78] }, b: { t: -40, arm: [110, -100] } },
  press: { m: "delt", p: "bell", s: [["r", 42, 71, 24, 4], ["r", 43, 40, 3, 32], ["r", 52, 74, 3, 12]], a: { ...SEAT, w: [64, 36] }, b: { w: [57, 14] } },
  lateral: { m: "delt", f: 1, p: "bell", a: { ...FRONT, e: [13, 33], w: [14, 46] }, b: { e: [22, 21], w: [35, 19] } },
  reverse: { m: "delt", f: 1, rear: 1, p: "bell", s: [["r", 44, 66, 32, 4]], a: { ...SIT, e: [15, 46], w: [4, 45] }, b: { e: [22, 40], w: [34, 37] } },
  curl: { m: "biceps", p: "bell", a: { ...STAND, arm: [92, 84] }, b: { arm: [88, -58] } },
  overhead: { m: "triceps", p: "bell", s: [["r", 42, 71, 24, 4], ["r", 52, 74, 3, 12]], a: { ...SEAT, arm: [-82, 128] }, b: { arm: [-84, 272] } },
  pushdown: { m: "triceps", p: "cable", c: [78, 0], a: { ...STAND, arm: [94, -42] }, b: { arm: [94, 72] } },
  squat: { m: "quads", p: "rack", a: { ...STAND, t: -87, near: [5, 5] }, b: { h: [41, 65], t: -50 } },
  legpress: { m: "quads", p: "sled", s: [["l", 14, 48, 40, 78, 4], ["r", 36, 78, 14, 4]], a: { h: [40, 70], t: 222, w: [38, 74], a: [67, 43] }, b: { a: [56, 53] } },
  rdl: { m: "hams", p: "bar", a: { ...STAND, t: -89, w: [62, 43] }, b: { h: [44, 47], t: -12, w: [62, 67] } },
  legcurl: { m: "hams", s: [["r", 34, 56, 28, 4], ["l", 36, 56, 31, 26, 4], ["r", 46, 60, 3, 26]], p: "roll", a: { h: [44, 50], t: -100, w: [54, 48], leg: [0, 6] }, b: { leg: [0, 116] } },
  thrust: { m: "glutes", p: "hip", s: [["r", 16, 60, 24, 5], ["r", 20, 65, 3, 21], ["r", 34, 65, 3, 21]], a: { h: [54, 73], t: 220, w: [52, 66], a: [82, 83] }, b: { h: [60, 56], t: 180, w: [57, 50] } },
  calf: { m: "calves", s: [["r", 56, 81, 20, 5], ["l", 82, 20, 82, 86, 3]], a: { h: [55, 45], t: -89, w: [80, 34], a: [55, 85], toe: [63, 80] }, b: { h: [56, 37], w: [80, 27], a: [56, 76] } },
  crunch: { m: "abs", a: { h: [58, 80], t: 180, near: [-6, -6], a: [86, 83] }, b: { t: 216, near: [-4, -8] } },
  legraise: { m: "abs", a: { h: [56, 80], t: 180, arm: [6, 0], leg: [-8, -8] }, b: { leg: [-86, -84] } },
  inclinecurl: { m: "biceps", p: "bell", s: [["l", 32, 42, 50, 72, 4], ["r", 48, 71, 18, 4], ["r", 54, 74, 3, 12]], a: { h: [56, 66], t: -122, arm: [96, 88], a: [80, 83] }, b: { arm: [92, -48] } },
  preacher: { m: "biceps", p: "bell", s: [["r", 40, 71, 22, 4], ["r", 48, 74, 3, 12], ["l", 60, 51, 72, 62, 4], ["l", 68, 60, 68, 86, 3]], a: { h: [51, 66], t: -76, arm: [46, 34], a: [77, 83] }, b: { arm: [46, -78] } },
  packcurl: { m: "biceps", p: "pack", a: { ...STAND, arm: [92, 84] }, b: { arm: [88, -50] } },
  legext: { m: "quads", s: [["r", 34, 56, 28, 4], ["l", 36, 56, 31, 26, 4], ["r", 46, 60, 3, 26]], p: "shin", a: { h: [44, 50], t: -104, w: [50, 52], leg: [0, 98] }, b: { leg: [0, 8] } },
  lunge: { m: "quads", two: 1, a: { h: [52, 46], t: -88, arm: [92, 88], leg: [62, 75], leg2: [112, 130], a: [0, 0] }, b: { h: [47, 59.5], leg: [8, 86], leg2: [85, 170] } },
  goblet: { m: "quads", p: "bell", a: { ...STAND, t: -87, near: [8, 7] }, b: { h: [41, 65], t: -58 } },
  handrdl: { m: "hams", p: "bell", a: { ...STAND, t: -89, w: [62, 43] }, b: { h: [44, 47], t: -12, w: [62, 67] } },
  bridge: { m: "glutes", a: { h: [58, 79], t: 178, arm: [4, 0], a: [78, 83] }, b: { h: [58, 65], t: 158, arm: [14, 4] } },
  slide: { m: "hams", a: { h: [58, 67], t: 162, arm: [6, 0], a: [78, 83] }, b: { h: [58, 73], t: 170, a: [96, 83] } },
  floorpress: { m: "chest", p: "bell", a: { h: [58, 80], t: 180, w: [33, 54], a: [86, 83] }, b: { w: [42, 68] } },
  highpush: { m: "chest", s: [["r", 8, 67, 20, 20]], a: { h: [57.5, 60.5], t: -8, w: [83, 83], a: [18, 63] }, b: { h: [57, 68], t: 9 } },
  pike: { m: "delt", a: { h: [47, 42], t: 47, w: [77, 83], a: [34, 79] }, b: { h: [50, 43], t: 62 } },
  narrow: { m: "triceps", a: { h: [55.6, 66.3], t: -20, w: [80, 83], a: [18, 80] }, b: { h: [57.7, 75.2], t: -7 } },
  packrow: { m: "back", p: "pack", a: { h: [44, 47], t: -14, w: [69, 66], a: [57, 83] }, b: { w: [58, 50] } },
  yraise: { m: "delt", a: { h: [50, 80], t: -5, arm: [12, 10], leg: [180, 180] }, b: { arm: [-24, -26] } },
  floorback: { m: "lowback", a: { h: [50, 80], t: 0, arm: [8, 6], leg: [180, 180] }, b: { t: -16, arm: [-20, -22], leg: [190, 192] } },
  plank: { m: "abs", a: { h: [55.6, 70.5], t: -11, arm: [88, 2], a: [18, 81] }, b: { h: [55.6, 71.8], t: -13 } },
  jog: { m: "quads", jog: 1, a: { h: [60, 43], t: -80, arm: [140, 40], leg: [35, 95], leg2: [115, 165], a: [0, 0] }, b: { arm: [50, -40], leg: [115, 165], leg2: [35, 95] } },
};
const LIMB = { torso: 26, thigh: 20, shin: 20, upper: 14, fore: 13 };
const along = (p, deg, n) => [p[0] + Math.cos(deg * Math.PI / 180) * n, p[1] + Math.sin(deg * Math.PI / 180) * n];
// Gelenk zwischen zwei festen Punkten finden. dir: 1 beugt nach vorn (Knie), -1 nach hinten (Ellenbogen)
const joint = (a, b, l1, l2, dir) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.max(Math.hypot(dx, dy), 1), l1 + l2 - 0.01), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(l1 * l1 - k * k, 0)) * dir, ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1); return [a[0] + ux * k + uy * h, a[1] + uy * k - ux * h]; };
const blend = (a, b, t) => Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * t) : a + (b - a) * t;
const num = n => (Math.round(n * 10) / 10).toString();
// Körperteil: zwei Kreise unterschiedlicher Dicke, glatt verbunden
const limb = (a, b, r1, r2) => { const d = Math.atan2(b[1] - a[1], b[0] - a[0]), at = (p, r, w) => num(p[0] + Math.cos(w) * r) + " " + num(p[1] + Math.sin(w) * r), q = Math.PI / 2; return `M${at(a, r1, d + q)}A${r1} ${r1} 0 0 1 ${at(a, r1, d - q)}L${at(b, r2, d - q)}A${r2} ${r2} 0 0 1 ${at(b, r2, d + q)}Z`; };
const shift = (a, b, from, to, off) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[1] - a[1]) / n * off, y = -(b[0] - a[0]) / n * off; return [from, to].map(t => [a[0] + (b[0] - a[0]) * t + x, a[1] + (b[1] - a[1]) * t + y]); };
// Muskelform: glatte Hülle um einen Knochen. Stützpunkte [Stelle, vorn, hinten], in jeder Haltung gleich viele, damit sie sich bewegen lässt
const smooth = p => { const n = p.length, at = i => p[(i + n) % n], c = (a, b, s) => num(a[0] + b[0] * s) + " " + num(a[1] + b[1] * s); let d = "M" + num(p[0][0]) + " " + num(p[0][1]); for (let i = 0; i < n; i++) { const a = at(i - 1), b = at(i), e = at(i + 1), f = at(i + 2); d += `C${c(b, [e[0] - a[0], e[1] - a[1]], 1 / 6)} ${c(e, [f[0] - b[0], f[1] - b[1]], -1 / 6)} ${num(e[0])} ${num(e[1])}`; } return d + "Z"; };
const frame_ = (a, b) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n]; return (s, off) => [a[0] + (b[0] - a[0]) * s + u[1] * off, a[1] + (b[1] - a[1]) * s - u[0] * off]; };
const flesh = (a, b, p) => { const at = frame_(a, b); return smooth([...p.map(x => at(x[0], x[1])), ...[...p].reverse().map(x => at(x[0], -x[2]))]); };
const wideAt = (p, s, k) => { const i = Math.max(p.findIndex(x => x[0] >= s), 1), a = p[i - 1], b = p[i]; return a[k] + (b[k] - a[k]) * (s - a[0]) / (b[0] - a[0]); };
// Muskel in der Hülle: liegt außen an und läuft an beiden Enden spitz zu
const belly = (a, b, p, front, from, to, deep) => { const at = frame_(a, b), g = front ? 1 : -1, k = front ? 1 : 2, s = q => from + (to - from) * q, out = q => at(s(q), g * (wideAt(p, s(q), k) - 0.35)), inn = (q, m) => at(s(q), g * (wideAt(p, s(q), k) - 0.35 - deep * m)); return smooth([out(0.03), out(0.25), out(0.5), out(0.75), out(0.97), inn(0.78, 0.8), inn(0.5, 1), inn(0.22, 0.8)]); };
const THIGH = [[-0.16, 2.6, 3], [0, 5, 5.6], [0.25, 6, 5.7], [0.55, 5.4, 4.7], [0.85, 4, 3.6], [1, 3.9, 3.3], [1.13, 2, 1.8]], SHIN = [[-0.1, 1.8, 1.8], [0.02, 3.4, 3.2], [0.25, 3, 5], [0.5, 2.7, 4], [0.8, 2.1, 2.1], [1, 2.1, 2], [1.08, 1.1, 1.1]];
const ARM = [[-0.18, 2, 2], [0, 3.9, 3.9], [0.25, 3.8, 3.7], [0.55, 3.5, 3.6], [0.85, 2.6, 2.6], [1.08, 1.6, 1.6]], FORE = [[-0.1, 1.6, 1.6], [0.05, 2.6, 2.6], [0.3, 3, 2.7], [0.65, 2.1, 2], [0.92, 1.5, 1.5], [1.02, 0.9, 0.9]];
// Rumpf von der Seite: vorn Bauch und Brust, hinten Gesäß, Hohlkreuz und oberer Rücken
const TRUNK = [[-0.2, 2.6, 3.4], [-0.02, 4.6, 6.6], [0.18, 4.7, 5.2], [0.4, 4.6, 3.8], [0.62, 5.6, 4.9], [0.82, 6.6, 5.9], [1, 4.8, 4.8], [1.12, 2.2, 2.6]], TRUNK_ = TRUNK.map(([s, a, b]) => [s, b, a]);
const HEAD_ = [[-0.6, 2, 2.2], [-0.45, 2.9, 4.4], [-0.22, 4.4, 4.5], [-0.06, 5, 5.7], [0.1, 5.2, 4.7], [0.4, 4.9, 4.6], [0.7, 3.4, 3.4], [0.84, 1.4, 1.5]];
// Eine Haltung als Liste [Farbe, Pfad]. Die Reihenfolge ist in jeder Haltung gleich, nur so lässt sie sich bewegen
const poseOf = (mv, t) => {
  const p = Object.fromEntries(Object.keys(mv.a).map(k => [k, mv.b[k] === undefined ? mv.a[k] : blend(mv.a[k], mv.b[k], t)])), out = [], add = (c, a, b, r1, r2 = r1) => out.push([c, limb(a, b, r1, r2)]), put = (c, d) => out.push([c, d]), disc = (c, q, r) => add(c, q, [q[0] + 0.1, q[1]], r);
  const bell = q => { add("i", [q[0] - 4, q[1]], [q[0] + 4, q[1]], 1); for (const s of [-1, 1]) { add("p", [q[0] + 4.6 * s, q[1] - 1.4], [q[0] + 4.6 * s, q[1] + 1.4], 2.1); add("q", [q[0] + 6.6 * s, q[1] - 0.8], [q[0] + 6.6 * s, q[1] + 0.8], 1.2); } }, plate = (q, r) => { disc("p", q, r); disc("q", q, r * 0.76); disc("p", q, r * 0.6); disc("i", q, 1.9); };
  if (mv.f) {
    const side = s => q => [60 + q[0] * s, q[1]], y = p.y, hip = p.hip, L = hip - y, both_ = (c, l) => { for (const s of [1, -1]) put(c, smooth(l.map(side(s)))); }, mus = (id, l) => { if (mv.m === id) both_("h", l); };
    if (mv.p === "cables") for (const s of [1, -1]) add("i", [60 + 58 * s, 6], side(s)(p.w), 0.5);
    if (mv.p === "lat") { add("i", [60, 0], [60, p.w[1]], 0.5); add("i", side(-1)([26, p.w[1]]), side(1)([26, p.w[1]]), 1.3); for (const s of [1, -1]) add("i", side(s)([26, p.w[1]]), side(s)([29, p.w[1] + 2.5]), 1.2); }
    for (const s of [1, -1]) { const at = side(s), th = THIGH.map(([q, a, b]) => [q, a * 0.94, b * 0.94]), sh = SHIN.map(([q, a, b]) => [q, (a + b) / 2, (a + b) / 2]); put("d", flesh(at([4.4, hip]), at(p.n), th)); put("d", flesh(at(p.n), at(p.a), sh)); add("d", at(p.a), at([p.a[0] + 2.2, p.a[1] + 1.8]), 2, 1.7); }
    put("b", flesh([60, y - 7], [60, y + 1], [[-0.1, 1.8, 1.8], [0.2, 2.7, 2.7], [0.7, 3, 3], [1.1, 4.6, 4.6]]));
    const half_ = [[2.6, y - 3], [6.4, y - 1.6], [10.6, y - 0.6], [11.2, y + 4], [9.9, y + L * 0.36], [7.3, y + L * 0.68], [7, y + L * 0.84], [8.2, hip + 1], [6.6, hip + 5], [1.5, hip + 6]]; put("b", smooth([...half_.map(side(1)), ...[...half_].reverse().map(side(-1))]));
    if (mv.m === "chest") { both_("h", [[0.9, y + 3.4], [4.6, y + 2.6], [8.4, y + 3.4], [10, y + 6], [7.8, y + 9.6], [3.8, y + 10.6], [0.9, y + 9.4]]); both_("s", [[0.7, y + 13], [2.9, y + 13], [3, y + 15.6], [0.7, y + 15.8]]); both_("s", [[0.7, y + 17], [2.8, y + 16.8], [2.7, y + 19.4], [0.7, y + 19.8]]); }
    else if (mv.m === "delt" && !mv.rear) { for (const [a, b] of [[[1, y + 10], [8, y + 9.4]], [[1.6, y + 13.4], [3.4, y + 13.4]], [[1.6, y + 17.4], [3.2, y + 17.4]], [[1.6, y + 21], [2.8, y + 21]]]) for (const s of [1, -1]) add("s", side(s)(a), side(s)(b), 0.45); } else add("s", [60, y + 1], [60, hip - 1], 0.45);
    mus("lats", [[9.9, y + 6.4], [10, y + L * 0.36], [7.3, y + L * 0.66], [3.4, y + L * 0.86], [1, y + L * 0.88], [1.3, y + L * 0.62], [4.2, y + L * 0.42], [7, y + 7.6]]);
    for (const s of [1, -1]) { const at = side(s), sh = at([9.6, y + 1.4]), el = at(p.e), wr = at(p.w), fit_ = P => s > 0 ? P : P.map(([q, a, b]) => [q, b, a]); put("e", flesh(sh, el, fit_(ARM))); put("l", flesh(el, wr, fit_(FORE))); disc("l", wr, 1.9); }
    if (mv.m === "delt" && !mv.rear) for (const s of [1, -1]) { const sh = [9.6, y + 1.4], n = Math.hypot(p.e[0] - sh[0], p.e[1] - sh[1]), u = [(p.e[0] - sh[0]) / n, (p.e[1] - sh[1]) / n]; put("h", flesh(side(s)([sh[0] - u[0] * 2.4, sh[1] - u[1] * 2.4]), side(s)([sh[0] + u[0] * 6.4, sh[1] + u[1] * 6.4]), [[0, 2.2, 2.2], [0.25, 3.6, 3.6], [0.6, 3.1, 3.1], [1, 0.8, 0.8]])); }
    if (mv.rear) mus("delt", [[4.6, y + 3.2], [7.6, y + 1.4], [11, y + 1], [12.8, y + 3], [11, y + 5.2], [7.4, y + 5]]);
    put("l", flesh([60, y - 6], [60, y - 17], [[-0.02, 1.8, 1.8], [0.16, 3.4, 3.4], [0.45, 4.6, 4.6], [0.75, 4.6, 4.6], [0.97, 2.6, 2.6]])); if (!mv.rear && mv.m !== "lats") { for (const s of [1, -1]) disc("d", [60 + 1.8 * s, y - 11.4], 0.55); }
    if (mv.p === "bell") for (const s of [1, -1]) bell(side(s)(p.w));
    return out;
  }
  const h = p.h, s = along(h, p.t, LIMB.torso), head = along(s, p.t + (mv.nod ?? 0), 10), hand = p.w ?? (p.near ? [s[0] + p.near[0], s[1] + p.near[1]] : null), elbow = hand ? joint(s, hand, LIMB.upper, LIMB.fore, -1) : along(s, p.arm[0], LIMB.upper), w = hand ?? along(elbow, p.arm[1], LIMB.fore);
  const legOf = l => { const knee = l ? along(h, l[0], LIMB.thigh) : joint(h, p.a, LIMB.thigh, LIMB.shin, 1), foot = l ? along(knee, l[1], LIMB.shin) : p.a, turn = l ? l[1] - 90 : 0; return [knee, foot, p.toe ?? (l || mv.p === "sled" ? along(foot, l ? turn : 225, 6) : ["chest", "triceps", "delt"].includes(mv.m) && !mv.p || p.arm && mv.m === "abs" ? [foot[0] + 1, foot[1] + 3] : [foot[0] + 6.5, foot[1] + 1.5])]; };
  const [knee, foot, toe] = legOf(p.leg), far = q => [q[0] + 1.8, q[1] - 1.1];
  const shoe = (c, f, z) => put(c, flesh(f, z, [[-0.42, 0.9, 0.7], [-0.25, 1.7, 1.7], [0.1, 2.1, 1.7], [0.6, 1.5, 1.7], [1.05, 0.9, 1]])), legs = (c, c2, k, f, z, g) => { put(c, flesh(g(h), g(k), THIGH)); put(c2, flesh(g(k), g(f), SHIN)); shoe(c2, g(f), g(z)); };
  if (mv.p === "cable") add("i", mv.c, w, 0.5);
  if (mv.p === "lever") { add("i", [w[0], w[1] - 4], [w[0], w[1] + 4], 1.3); add("q", [66, 2], [w[0] + 1, w[1] - 4], 1.5); }
  if (mv.p === "sled") { const mid = along(foot, -45, 3); add("p", along(mid, 45, 13), along(mid, 225, 13), 1.8); }
  put("d", flesh(far(s), far(elbow), ARM)); put("d", flesh(far(elbow), far(w), FORE));
  if (mv.jog || mv.two) { const [k, f, z] = legOf(p.leg2); legs("d", "d", k, f, z, q => q); } else legs("d", "d", knee, foot, toe, far);
  legs("b", "l", knee, foot, toe, q => q);
  if (mv.m === "quads") put("h", belly(h, knee, THIGH, true, 0.1, 0.95, 5)); if (mv.m === "hams") put("h", belly(h, knee, THIGH, false, 0.14, 0.98, 4.4)); if (mv.m === "calves") put("h", belly(knee, foot, SHIN, false, 0.06, 0.66, 4));
  put("b", flesh(s, head, [[-0.25, 2.6, 3.2], [0, 3.1, 3.6], [0.4, 2.4, 2.6], [0.7, 2.2, 2.4]])); put("b", flesh(h, s, TRUNK_));
  const zone_ = (front, a, b, deep) => put("h", belly(h, s, TRUNK_, !front, a, b, deep));
  if (mv.m === "chest") zone_(true, 0.5, 1.06, 6); if (mv.m === "abs") zone_(true, 0.05, 0.62, 3.4); if (mv.m === "back") zone_(false, 0.5, 1.04, 4.2); if (mv.m === "lowback") zone_(false, 0.1, 0.62, 3); if (mv.m === "glutes") zone_(false, -0.17, 0.2, 5.2);
  put("l", flesh(along(head, p.t + (mv.nod ?? 0), -0.6), along(head, p.t + (mv.nod ?? 0), 9), HEAD_.map(([q, a, b]) => [q + 0.1, a, b])));
  { const at = frame_(head, along(head, p.t + (mv.nod ?? 0), 9)); disc("d", at(0.2, -3.1), 0.55); disc("e", at(0.08, 0.9), 1.05); }
  if (mv.p === "rack") plate((q => [q[0] - 4, q[1]])(along(s, p.t + 180, 1)), 8.5);
  if (mv.p === "hip") plate([h[0], h[1] - 8], 9);
  if (mv.p === "bar") plate(w, mv.r ?? 8.5);
  if (mv.p === "bell") bell(w);
  put("e", flesh(s, elbow, ARM)); put("l", flesh(elbow, w, FORE)); disc("l", w, 1.9);
  if (mv.m === "biceps") put("h", belly(s, elbow, ARM, true, 0.2, 0.95, 3.4)); if (mv.m === "triceps") put("h", belly(s, elbow, ARM, false, 0.1, 0.92, 3.4)); if (mv.m === "delt") put("h", flesh(along(s, Math.atan2(elbow[1] - s[1], elbow[0] - s[0]) * 180 / Math.PI, -2.4), along(s, Math.atan2(elbow[1] - s[1], elbow[0] - s[0]) * 180 / Math.PI, 6.4), [[0, 2.2, 2.2], [0.25, 3.8, 3.8], [0.6, 3.3, 3.3], [1, 0.8, 0.8]]));
  if (mv.p === "shin") disc("p", along(along(knee, p.leg[1], 17), p.leg[1] - 90, 4.6), 3.2);
  if (mv.p === "pack") { const [x, y] = w.map(n => n + 0), q = n => num(n); put("q", `M${q(x - 5)} ${q(y + 2)}L${q(x - 3)} ${q(y)}L${q(x + 3)} ${q(y)}L${q(x + 5)} ${q(y + 2)}L${q(x + 6)} ${q(y + 13)}L${q(x + 4)} ${q(y + 15)}L${q(x - 4)} ${q(y + 15)}L${q(x - 6)} ${q(y + 13)}Z`); put("p", `M${q(x - 3.5)} ${q(y + 7)}L${q(x + 3.5)} ${q(y + 7)}L${q(x + 4)} ${q(y + 13)}L${q(x - 4)} ${q(y + 13)}Z`); }
  if (mv.p === "roll") disc("p", along(along(knee, p.leg[1], 17), p.leg[1] + 90, 4.6), 3.2);
  return out;
};
const PAINT = { b: "#2F64AB", e: "#3E79C4", l: "#5B9BE0", d: "#1D3F70", s: "#234E88", h: "#FF8A1F", p: "#7D8795", q: "#59626F", i: "#D5DAE0" }, STEPS = [0, 0.03, 0.12, 0.27, 0.5, 0.73, 0.88, 0.97, 1];
// Bewegt oder als Standbild. Wer im Handy "Bewegung reduzieren" anhat, sieht das Standbild
const moveOf = (id, live) => { const mv = MOVES[id]; if (!mv) return ""; const still = matchMedia("(prefers-reduced-motion:reduce)").matches, go = live && !still, frames = (go ? [...STEPS, ...STEPS.slice(0, -1).reverse()] : [mv.jog || ["packrow", "slide", "pike"].includes(id) ? 0 : id === "calf" || mv.p === "hip" || mv.m === "biceps" || ["lateral", "legraise", "legext", "lunge", "yraise", "floorback", "bridge"].includes(id) ? 1 : 0.8]).map(t => poseOf(mv, t));
  const props = (mv.s ?? []).map(([k, a, b, c, d, w]) => k === "r" ? `<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="1.6" fill="${c > d ? "#565C68" : "#343842"}"/>` : `<path d="M${a} ${b}L${c} ${d}" stroke="#3A3D45" stroke-width="${w}" stroke-linecap="round"/>`).join("");
  return `<svg class="move" viewBox="2 -9 116 99" aria-hidden="true"><path d="M6 87H114" stroke="#4A4E58" stroke-width="1"/>${props}${frames[0].map(([c, d], i) => `<path d="${d}" fill="${PAINT[c]}">${go ? `<animate attributeName="d" dur="${mv.jog ? 1 : 2.8}s" repeatCount="indefinite" values="${frames.map(f => f[i][1]).join(";")}"/>` : ""}</path>`).join("")}</svg>`; };
// Kleines Körperbild für Muskeln ohne eigenes Bewegungsbild
const spotOf = (id, help = {}) => { const rear = !FORMS[0].parts[0].some(p => p.id === id), tone = x => x === id ? "#FF8A1F" : help[x] ? "#8A5A2E" : "#20506A"; return `<svg class="move" viewBox="0 0 200 412" aria-hidden="true">${body(rear ? 1 : 0, state.ego, tone)}</svg>`; };
const picOf = (key, live) => { const x = exFor(key); return x ? moveOf(x.id, live) : spotOf(idOf(key)); };
