const jwt = require('jsonwebtoken');
const pool = require('../config/db');
exports.protect = async (req,res,next) => {
  try {
    const header=req.headers.authorization||'';
    if(!header.startsWith('Bearer ')) return res.status(401).json({message:'Authentification requise.'});
    const payload=jwt.verify(header.slice(7),process.env.JWT_SECRET);
    const [rows]=await pool.execute('SELECT id,email,full_name,role,is_active FROM admins WHERE id=? LIMIT 1',[payload.id]);
    if(!rows.length || !rows[0].is_active) return res.status(401).json({message:'Compte administrateur inactif.'});
    req.admin=rows[0]; next();
  } catch(e){ return res.status(401).json({message:'Jeton invalide ou expiré.'}); }
};
exports.adminOnly=(req,res,next)=>req.admin?.role==='admin'?next():res.status(403).json({message:'Accès administrateur refusé.'});
