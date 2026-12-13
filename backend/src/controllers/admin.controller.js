const pool=require('../config/db');
const asyncWrap=require('../utils/asyncHandler');
const allowedStatuses=['preparation','travaux','livre'];
const slugify=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
exports.dashboard=async(req,res)=>{
 const [[promos]]=await pool.query('SELECT COUNT(*) total FROM promotions');
 const [[published]]=await pool.query('SELECT COUNT(*) total FROM promotions WHERE is_published=1');
 const [[messages]]=await pool.query("SELECT COUNT(*) total FROM contact_messages WHERE status='new'");
 const [[unread]]=await pool.query("SELECT COUNT(*) total FROM contact_messages WHERE status IN ('new','in_progress')");
 const [latest]=await pool.query('SELECT id,name,email,subject,status,created_at FROM contact_messages ORDER BY created_at DESC LIMIT 8');
 res.json({data:{promotions:promos.total,publishedPromotions:published.total,newMessages:messages.total,pendingMessages:unread.total,latestMessages:latest}});
};
exports.listPromotions=async(req,res)=>{const [rows]=await pool.query('SELECT * FROM promotions ORDER BY sort_order,id');res.json({data:rows});};
exports.createPromotion=async(req,res)=>{
 const b=req.body||{}; if(!b.name)return res.status(400).json({message:'Le nom est obligatoire.'});
 const slug=slugify(b.slug||b.name);
 const [r]=await pool.execute('INSERT INTO promotions(slug,name,surtitle,tagline,commune,address,status,building_description,delivery_date,is_published,sort_order) VALUES(?,?,?,?,?,?,?,?,?,?,?)',
 [slug,b.name,b.surtitle||null,b.tagline||null,b.commune||null,b.address||null,allowedStatuses.includes(b.status)?b.status:'preparation',b.building_description||null,b.delivery_date||null,b.is_published?1:0,Number(b.sort_order||0)]);
 res.status(201).json({message:'Promotion créée.',id:r.insertId,slug});
};
exports.updatePromotion=async(req,res)=>{
 const b=req.body||{},id=req.params.id;
 const [old]=await pool.execute('SELECT * FROM promotions WHERE id=?',[id]);if(!old.length)return res.status(404).json({message:'Promotion introuvable.'});
 const p=old[0],slug=slugify(b.slug||p.slug);
 await pool.execute(`UPDATE promotions SET slug=?,name=?,surtitle=?,tagline=?,commune=?,address=?,status=?,building_description=?,delivery_date=?,is_published=?,sort_order=? WHERE id=?`,
 [slug,b.name??p.name,b.surtitle??p.surtitle,b.tagline??p.tagline,b.commune??p.commune,b.address??p.address,allowedStatuses.includes(b.status)?b.status:p.status,b.building_description??p.building_description,b.delivery_date??p.delivery_date,b.is_published===undefined?p.is_published:(b.is_published?1:0),b.sort_order??p.sort_order,id]);
 res.json({message:'Promotion mise à jour.'});
};
exports.deletePromotion=async(req,res)=>{const [r]=await pool.execute('DELETE FROM promotions WHERE id=?',[req.params.id]);if(!r.affectedRows)return res.status(404).json({message:'Promotion introuvable.'});res.json({message:'Promotion supprimée.'});};
exports.upsertTypology=async(req,res)=>{
 const b=req.body||{},id=req.params.id;
 if(!b.label)return res.status(400).json({message:'Le libellé (T2, F3, T4…) est obligatoire.'});
 const [p]=await pool.execute('SELECT id FROM promotions WHERE id=?',[id]);if(!p.length)return res.status(404).json({message:'Promotion introuvable.'});
 const [r]=await pool.execute('INSERT INTO typologies(promotion_id,label,surface,description,highlights,sort_order) VALUES(?,?,?,?,?,?)',
 [id,b.label,b.surface||null,b.description||null,JSON.stringify(b.highlights||[]),Number(b.sort_order||0)]);
 res.status(201).json({message:'Typologie créée.',id:r.insertId});
};
exports.updateTypology=async(req,res)=>{
 const b=req.body||{};await pool.execute('UPDATE typologies SET label=COALESCE(?,label),surface=COALESCE(?,surface),description=COALESCE(?,description),highlights=COALESCE(?,highlights),sort_order=COALESCE(?,sort_order) WHERE id=?',
 [b.label??null,b.surface??null,b.description??null,b.highlights?JSON.stringify(b.highlights):null,b.sort_order??null,req.params.id]);res.json({message:'Typologie mise à jour.'});
};
exports.deleteTypology=async(req,res)=>{const [r]=await pool.execute('DELETE FROM typologies WHERE id=?',[req.params.id]);if(!r.affectedRows)return res.status(404).json({message:'Typologie introuvable.'});res.json({message:'Typologie supprimée.'});};
exports.addRooms=async(req,res)=>{
 const rooms=Array.isArray(req.body.rooms)?req.body.rooms:[];if(!rooms.length)return res.status(400).json({message:'Fournir un tableau rooms.'});
 const conn=await pool.getConnection();try{await conn.beginTransaction();for(let i=0;i<rooms.length;i++){const x=rooms[i];await conn.execute('INSERT INTO typology_rooms(typology_id,room_name,surface,sort_order) VALUES(?,?,?,?)',[req.params.id,x.room_name,x.surface||null,i]);}await conn.commit();res.status(201).json({message:'Pièces ajoutées.'});}catch(e){await conn.rollback();throw e;}finally{conn.release();}
};
exports.uploadMedia=async(req,res)=>{
 const id=Number(req.params.id);const [p]=await pool.execute('SELECT id FROM promotions WHERE id=?',[id]);if(!p.length)return res.status(404).json({message:'Promotion introuvable.'});
 if(!req.files?.length)return res.status(400).json({message:'Aucun fichier reçu.'});
 const {category='gallery',typology_id=null,alt_text=null}=req.body||{};
 const conn=await pool.getConnection();try{await conn.beginTransaction();const saved=[];for(const f of req.files){const url='/uploads/promotions/'+id+'/'+f.filename;const [r]=await conn.execute('INSERT INTO media(promotion_id,typology_id,category,file_name,image_url,mime_type,file_size,alt_text) VALUES(?,?,?,?,?,?,?,?)',[id,typology_id||null,category,f.filename,url,f.mimetype,f.size,alt_text||f.originalname]);saved.push({id:r.insertId,url});}await conn.commit();res.status(201).json({message:'Fichier(s) téléversé(s).',data:saved});}catch(e){await conn.rollback();throw e;}finally{conn.release();}
};
exports.deleteMedia=async(req,res)=>{const [rows]=await pool.execute('SELECT file_name,image_url FROM media WHERE id=?',[req.params.mediaId]);if(!rows.length)return res.status(404).json({message:'Média introuvable.'});await pool.execute('DELETE FROM media WHERE id=?',[req.params.mediaId]);res.json({message:'Média retiré de la galerie. Supprimer le fichier du stockage si nécessaire.'});};
exports.setCover=async(req,res)=>{await pool.execute('UPDATE media SET is_cover=0 WHERE promotion_id=?',[req.params.id]);const [r]=await pool.execute('UPDATE media SET is_cover=1 WHERE id=? AND promotion_id=?',[req.params.mediaId,req.params.id]);if(!r.affectedRows)return res.status(404).json({message:'Média introuvable.'});res.json({message:'Image principale définie.'});};
exports.listMessages=async(req,res)=>{const [rows]=await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC');res.json({data:rows});};
exports.updateMessage=async(req,res)=>{const allowed=['new','in_progress','answered','archived'];if(!allowed.includes(req.body.status))return res.status(400).json({message:'Statut invalide.'});const [r]=await pool.execute('UPDATE contact_messages SET status=? WHERE id=?',[req.body.status,req.params.id]);if(!r.affectedRows)return res.status(404).json({message:'Message introuvable.'});res.json({message:'Statut du message modifié.'});};
exports.deleteMessage=async(req,res)=>{const [r]=await pool.execute('DELETE FROM contact_messages WHERE id=?',[req.params.id]);if(!r.affectedRows)return res.status(404).json({message:'Message introuvable.'});res.json({message:'Message supprimé.'});};
exports.updateSettings=async(req,res)=>{const entries=Object.entries(req.body||{});const c=await pool.getConnection();try{await c.beginTransaction();for(const [k,v] of entries)await c.execute('INSERT INTO site_settings(setting_key,setting_value,is_public) VALUES(?,?,1) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value)',[k,String(v)]);await c.commit();res.json({message:'Paramètres enregistrés.'});}catch(e){await c.rollback();throw e;}finally{c.release();}};
exports.getSettings=async(req,res)=>{const [rows]=await pool.query('SELECT * FROM site_settings ORDER BY setting_key');res.json({data:rows});};
