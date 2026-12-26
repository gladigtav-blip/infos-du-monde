const fs=require('fs');fs.mkdirSync('vues',{recursive:true});fs.copyFileSync('site/data/infos.json','vues/infos.json');
