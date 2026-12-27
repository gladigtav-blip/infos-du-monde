import{readFileSync}from"node:fs";const o=JSON.parse(readFileSync("src/etf.json"));for(let i=0;i<o.length;i+=20)console.log("ETF "+JSON.stringify(o.slice(i,i+20)))
