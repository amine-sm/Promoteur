const multer=require('multer');
const path=require('path');
const fs=require('fs');
const root=path.resolve(process.env.UPLOAD_DIR||'uploads');
const storage=multer.diskStorage({
 destination:(req,file,cb)=>{
   const folder=path.join(root,'promotions',String(req.params.id||'general'));
   fs.mkdirSync(folder,{recursive:true}); cb(null,folder);
 },
 filename:(req,file,cb)=>{
   const ext=path.extname(file.originalname).toLowerCase();
   const safe=path.basename(file.originalname,ext).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9-_]/g,'-').slice(0,60);
   cb(null,`${Date.now()}-${safe||'image'}${ext}`);
 }
});
const fileFilter=(req,file,cb)=>{
 const allowed=['image/jpeg','image/png','image/webp','image/avif','application/pdf'];
 if(!allowed.includes(file.mimetype)) return cb(new Error('Format refusé. Formats autorisés : JPG, PNG, WEBP, AVIF, PDF.'));
 cb(null,true);
};
module.exports=multer({storage,fileFilter,limits:{fileSize:Number(process.env.MAX_FILE_SIZE_MB||12)*1024*1024,files:20}});
