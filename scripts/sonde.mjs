process.env.ESSAI="1";await import("./etf.mjs");console.log(JSON.parse((await import("node:fs")).readFileSync("src/etf.json")).map(x=>"ETF "+JSON.stringify(x)).join("\n"));
