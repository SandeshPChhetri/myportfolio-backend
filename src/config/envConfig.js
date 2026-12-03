import dotenv from "dotenv";

dotenv.config();

const envs = {
    port : process.env.PORT,
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
    receiver: process.env.RECEIVER_EMAIL,
    frontend_url: process.env.FRONTEND_URL,
    resend_api: process.env.RESEND_API_KEY,
    email_from: process.env.EMAIL_FROM
}

export {envs};