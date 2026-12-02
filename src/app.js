import express from "express";
import rateLimit from "express-rate-limit";
import cors from "cors"; 
import helmet from "helmet";
import { envs } from "./config/envConfig.js";

import contactRoutes from "./routes/contact.routes.js";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());

app.use(cors({
    origin: envs.frontend_url,
    methods:["POST"],
    allowedHeaders: ["Content-Type"]
}))

app.use(express.json());
// app.use(express.json({limit:"10Kb"}));

const contactLimiter = rateLimit({
    windowMs: 15*60*1000,
    limit: 5,
    message:{
        success: false,
        message: "Too many requests. Please try again later."
    }
})

app.use("/api/contact",contactLimiter,contactRoutes);

app.get("/",(req,res)=>{
    res.send("Portfolio backend is running");
})

export {app};