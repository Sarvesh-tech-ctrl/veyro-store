const jwt=require("jsonwebtoken");
exports.auth=(req,res,next)=>{const h=req.headers.authorization||"";const t=h.startsWith("Bearer ")?h.slice(7):"";if(!t)return res.status(401).json({success:false,message:"Please sign in."});try{req.user=jwt.verify(t,process.env.JWT_SECRET);next()}catch{return res.status(401).json({success:false,message:"Session expired. Sign in again."})}};
exports.admin=(req,res,next)=>req.user?.role==="admin"?next():res.status(403).json({success:false,message:"Admin access required."});
