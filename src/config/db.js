require("dotenv").config();
const {Pool}=require("pg");
const pool=new Pool({
 host:process.env.DB_HOST,port:Number(process.env.DB_PORT||5432),
 database:process.env.DB_NAME||"postgres",user:process.env.DB_USER,
 password:process.env.DB_PASSWORD,
 ssl:String(process.env.DB_SSL||"true").toLowerCase()==="true"?{rejectUnauthorized:false}:false,
 max:5,connectionTimeoutMillis:10000,idleTimeoutMillis:30000
});
pool.on("error",e=>console.error("Database pool error:",e.message));
module.exports=pool;
