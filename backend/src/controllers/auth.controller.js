const pool=require('../config/db');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
exports.login=async(req,res)=>{
 const {email,password}=req.body||{};
 if(!email||!password) return res.status(400).json({message:'E-mail et mot de passe obligatoires.'});
 const [rows]=await pool.execute('SELECT * FROM admins WHERE email=? LIMIT 1',[String(email).toLowerCase().trim()]);
 const admin=rows[0];
 if(!admin||!admin.is_active||!(await bcrypt.compare(password,admin.password_hash))) return res.status(401).json({message:'Identifiants incorrects.'});
 await pool.execute('UPDATE admins SET last_login_at=NOW() WHERE id=?',[admin.id]);
 const token=jwt.sign({id:admin.id,role:admin.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'12h'});
 res.json({token,admin:{id:admin.id,email:admin.email,fullName:admin.full_name,role:admin.role}});
};
exports.me=(req,res)=>res.json({admin:req.admin});
