const multer=require("multer"),path=require("path"),fs=require("fs");
const dir=path.join(process.cwd(),"uploads");fs.mkdirSync(dir,{recursive:true});
module.exports=multer({storage:multer.diskStorage({destination:dir,filename:(r,f,cb)=>cb(null,Date.now()+"-"+Math.random().toString(36).slice(2)+path.extname(f.originalname).toLowerCase())}),limits:{fileSize:Number(process.env.MAX_UPLOAD_MB||5)*1024*1024},fileFilter:(r,f,cb)=>cb(null,["image/jpeg","image/png","image/webp","image/avif"].includes(f.mimetype))});
