import { createRequire } from "node:module";import { FLUX } from "./actualites.mjs";
const { chromium } = createRequire("/tmp/pw/")("playwright-core");
const b=await chromium.launch({channel:"chrome"}),p=await b.newPage();await p.goto("https://gladigtav-blip.github.io/infos-du-monde/");
const r=await p.evaluate(U=>Promise.all(U.map(async u=>{const d=Date.now();try{const r=await fetch(u,{cache:"no-cache",credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(9000)});const t=await r.text();return`${r.status} ${(t.match(/<item|<entry/g)||[]).length} titres ${Date.now()-d}ms ${r.redirected?"redirigé "+r.url:""}`}catch(e){return"ECHEC "+e.message}})),FLUX.filter(f=>f.d).map(f=>f.u));
FLUX.filter(f=>f.d).forEach((f,i)=>console.log("FL",f.s,f.t,f.u,r[i]));await b.close();
console.log("fin");
