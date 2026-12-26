const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs');fs.mkdirSync('vues',{recursive:true});
http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u==='/')u='/index.html';try{r.setHeader('content-type',u.endsWith('html')?'text/html':'application/octet-stream');r.end(fs.readFileSync('site'+u))}catch{r.statusCode=404;r.end()}}).listen(8000);
(async()=>{const b=await chromium.launch({channel:'chrome'});
const page=async h=>{const c=await b.newContext({viewport:{width:390,height:1300},locale:'fr-FR',timezoneId:'Europe/Paris'});await c.addInitScript(()=>localStorage.setItem('cours','true'));const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8000/#'+h);await p.waitForTimeout(1500);return p};
const lire=async(p,n)=>{await p.waitForTimeout(7000);let t='';for(const f of p.frames())if(f!==p.mainFrame())t+=' §'+(await f.evaluate(()=>document.body.innerText).catch(e=>'?')).replace(/\s+/g,' ').slice(0,230);console.log('##',n,t);fs.appendFileSync('vues/texte.txt',n+' '+t+'\n');await p.screenshot({path:'vues/'+n.replace(/[^a-z0-9]/gi,'')+'.jpg',type:'jpeg',quality:70})};
const S={'france-bourse':'[data-bf=etf]','monde-bourse':'[data-bm=etf]'};
await Promise.all(Object.entries(S).map(async([h,c])=>{const p=await page(h);if(await p.$('#coursb'))await p.click('#coursb');await p.click(c);for(const e of h[0]==='f'?['EURONEXT:WPEA','EURONEXT:ESE','EURONEXT:ETZ']:['AMEX:VTI','NASDAQ:BND']){await p.click(`[data-etf="${e}"]`);await lire(p,e)}}));
await b.close();process.exit()})()
