import nodemailer from "nodemailer";
import { envs } from "./envConfig.js";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth:{
        user: envs.user,
        pass: envs.pass
    }
});

export {transporter};