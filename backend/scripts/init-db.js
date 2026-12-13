require('dotenv').config();
const mysql=require('mysql2/promise');const fs=require('fs');const path=require('path');
(async()=>{let c;try{
 c=await mysql.createConnection({host:process.env.DB_HOST||'127.0.0.1',port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||'',multipleStatements:true});
 const db=(process.env.DB_NAME||'promotion_immobiliere').replace(/[^a-zA-Z0-9_]/g,'');
 await c.query(`CREATE DATABASE IF NOT EXISTS \`${db}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
 await c.query(`USE \`${db}\``);
 const sql=fs.readFileSync(path.join(__dirname,'../database/schema.sql'),'utf8');
 await c.query(sql);
 const media=[
 ['bir-el-djir','cover','/uploads/seed/vue-aerienne.jpg','Vue aérienne de la Résidence 1',1],
 ['bir-el-djir','gallery','/uploads/seed/hero-facade.jpg','Façade principale',0],
 ['bir-el-djir','gallery','/uploads/seed/facade-avenue.jpg','Façade sur avenue',0],
 ['bir-el-djir','gallery','/uploads/seed/facade-portrait.jpg','Vue verticale de façade',0],
 ['bir-el-djir','gallery','/uploads/seed/socle-commercial.jpg','Socle commercial',0],
 ['bir-el-djir','gallery','/uploads/seed/plan-situation.jpg','Plan de situation',0],
 ['bir-el-djir','gallery','/uploads/seed/plan-situation-schema.jpg','Schéma de situation',0],
 ['bir-el-djir','plan','/uploads/seed/plan-t2.jpg','Plan coté T2',0],
 ['bir-el-djir','3d','/uploads/seed/t2-3d.jpg','Vue 3D T2',0],
 ['bir-el-djir','plan','/uploads/seed/plan-f3.jpg','Plan coté F3',0],
 ['bir-el-djir','3d','/uploads/seed/f3-3d.jpg','Vue 3D F3',0],
 ['bir-el-djir','plan','/uploads/seed/plan-etage.jpg','Plan d’étage',0],
 ['bir-el-djir','3d','/uploads/seed/etage-3d.jpg','Vue 3D étage',0],
 ['bir-el-djir','gallery','/uploads/seed/etage-eclate.jpg','Étage éclaté',0],
 ['bir-el-djir','gallery','/uploads/seed/interieur-sejour.jpg','Intérieur séjour',0],
 ['bir-el-djir','gallery','/uploads/seed/interieur-chambre.jpg','Intérieur chambre',0],
 ['bir-el-djir','gallery','/uploads/seed/interieur-cuisine.jpg','Intérieur cuisine',0],
 ['bir-el-djir','gallery','/uploads/seed/interieur-sdb.jpg','Salle de bains',0],
 ['elmordjane','cover','/uploads/seed/elmordjane/corner-jour.jpg','Résidence ELMORDJANE — angle de rue',1],
 ['elmordjane','gallery','/uploads/seed/elmordjane/corner-nuit.jpg','Résidence ELMORDJANE — vue de nuit',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/tour-jour.jpg','Tour — vue de jour',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/facade-commerces.jpg','Façade des commerces',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/rue-acces.jpg','Rue et accès',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/vue-dessus.jpg','Vue depuis le dessus',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/detail-haut.jpg','Détail attique',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/iso-jour.jpg','Vue isométrique jour',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/iso-nuit.jpg','Vue isométrique nuit',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/elevation-residence.jpg','Élévation façade résidence',0],
 ['elmordjane','gallery','/uploads/seed/elmordjane/elevation-elmordjane.jpg','Élévation façade ELMORDJANE',0],
 ['elmordjane','plan','/uploads/seed/elmordjane/f3-plan.jpg','Plan F3',0],
 ['elmordjane','3d','/uploads/seed/elmordjane/f3-3d.jpg','Vue 3D F3',0],
 ['elmordjane','plan','/uploads/seed/elmordjane/t4-plan.jpg','Plan T4',0],
 ['elmordjane','3d','/uploads/seed/elmordjane/t4-3d.jpg','Vue 3D T4',0]
 ];
 for(const [slug,cat,url,alt,cover] of media){
  const [[p]] = await c.query('SELECT id FROM promotions WHERE slug=?',[slug]);
  const [[exists]] = await c.query('SELECT id FROM media WHERE promotion_id=? AND image_url=?',[p.id,url]);
  if(!exists) await c.execute('INSERT INTO media(promotion_id,category,file_name,image_url,alt_text,is_cover) VALUES(?,?,?,?,?,?)',[p.id,cat,path.basename(url),url,alt,cover]);
 }
 console.log('Base initialisée. Promotions, typologies, pièces, étapes, caractéristiques et galerie préchargées.');
}catch(e){console.error(e);process.exitCode=1;}finally{if(c)await c.end();}})();
