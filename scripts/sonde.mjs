await import("./etf.mjs");const L=JSON.parse((await import("node:fs")).readFileSync("src/etf.json"));for(let i=0;i<L.length;i+=20)console.log("ETF "+JSON.stringify(L.slice(i,i+20)));
