import dotenv from "dotenv";

dotenv.config();

const envs = {
    port : process.env.PORT,
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
    frontend_url: process.env.FRONTEND_URL
}

export {envs};