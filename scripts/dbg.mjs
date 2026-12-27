import { genre } from "./sorties.mjs";
import * as S from "./sorties.mjs";
const l = await S.openagenda(), p = (a, b, c, d) => Math.hypot((a - c) * 111, (b - d) * 78);
for (const [n, a, b] of [["Lyon", 45.7676, 4.835], ["Dijon", 47.3218, 5.0416], ["Nice", 43.696, 7.2714], ["Le Havre", 49.4943, 0.1078]]) { console.log("##", n); for (const x of l) if (p(a, b, x.la, x.lo) < 12 && !genre(x) && Date.parse(x.b) - Date.parse(x.a) > 3 * 864e5) console.log("  ", [x.a, x.b, x.t, x.l, x.k.slice(0, 50), x.d.slice(0, 110)].join(" | ")); }
