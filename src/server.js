require("dotenv").config();
const express=require("express"),cors=require("cors"),helmet=require("helmet"),path=require("path"),db=require("./config/db"),schema=require("./config/schema");
const app=express();app.set("trust proxy",1);app.use(helmet({crossOriginResourcePolicy:{policy:"cross-origin"}}));app.use(cors({origin:process.env.FRONTEND_URL?process.env.FRONTEND_URL.split(",").map(x=>x.trim()):true}));app.use(express.json({limit:"1mb"}));app.use("/uploads",express.static(path.join(process.cwd(),"uploads")));app.use(express.static(path.join(process.cwd(),"public")));
app.get("/api/health",async(req,res)=>{try{const q=await db.query("SELECT current_database() AS db");res.json({success:true,service:"VEYRO",database:q.rows[0].db})}catch(e){res.status(503).json({success:false,message:"Database unavailable"})}});
app.use("/api/auth",require("./routes/auth"));app.use("/api/products",require("./routes/products"));app.use("/api/orders",require("./routes/orders"));
app.get(/.*/,(req,res,next)=>req.path.startsWith("/api/")?next():res.sendFile(path.join(process.cwd(),"public","index.html")));
app.use((e,req,res,next)=>{console.error(e.message);res.status(400).json({success:false,message:e.message||"Request failed"})});
(async()=>{try{await schema();const port=Number(process.env.PORT||5000);app.listen(port,()=>console.log(`VEYRO running at http://localhost:${port}`))}catch(e){console.error("Startup failed:",e.message);process.exit(1)}})();
