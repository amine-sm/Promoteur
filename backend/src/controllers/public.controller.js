const pool=require('../config/db');
exports.promotions=async(req,res)=>{
 const [rows]=await pool.execute(`SELECT p.*, (SELECT image_url FROM media m WHERE m.promotion_id=p.id AND m.is_cover=1 ORDER BY m.sort_order LIMIT 1) cover_image FROM promotions p WHERE p.is_published=1 ORDER BY p.sort_order,p.id`);
 res.json({data:rows});
};
exports.promotionBySlug=async(req,res)=>{
 const [p]=await pool.execute('SELECT * FROM promotions WHERE slug=? AND is_published=1 LIMIT 1',[req.params.slug]);
 if(!p.length)return res.status(404).json({message:'Promotion introuvable.'});
 const id=p[0].id;
 const [[media],[types],[steps],[facts]] = await Promise.all([
 pool.execute('SELECT * FROM media WHERE promotion_id=? ORDER BY sort_order,id',[id]),
 pool.execute('SELECT * FROM typologies WHERE promotion_id=? ORDER BY sort_order,id',[id]),
 pool.execute('SELECT * FROM project_steps WHERE promotion_id=? ORDER BY sort_order,id',[id]),
 pool.execute('SELECT * FROM promotion_features WHERE promotion_id=? ORDER BY sort_order,id',[id])
 ]);
 for(const t of types){const [rooms]=await pool.execute('SELECT room_name,surface FROM typology_rooms WHERE typology_id=? ORDER BY sort_order,id',[t.id]);t.rooms=rooms;}
 res.json({data:{...p[0],media,typologies:types,steps,features:facts}});
};
exports.contact=async(req,res)=>{
 const {name,phone,email,subject,message,promotion_slug}=req.body||{};
 if(!name||!email||!message)return res.status(400).json({message:'Nom, e-mail et message sont obligatoires.'});
 if(String(message).length>5000)return res.status(400).json({message:'Message trop long.'});
 const [r]=await pool.execute('INSERT INTO contact_messages(name,phone,email,subject,message,promotion_slug,ip_address,user_agent) VALUES(?,?,?,?,?,?,?,?)',
 [String(name).trim(),phone||null,String(email).trim(),subject||'Demande d’information',String(message).trim(),promotion_slug||null,req.ip,req.get('user-agent')||null]);
 res.status(201).json({message:'Votre demande a été enregistrée.',id:r.insertId});
};
exports.settings=async(req,res)=>{
 const [rows]=await pool.execute('SELECT setting_key,setting_value FROM site_settings WHERE is_public=1');
 res.json({data:Object.fromEntries(rows.map(x=>[x.setting_key,x.setting_value]))});
};
