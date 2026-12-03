import { Resend } from "resend";
import { envs } from "./envConfig.js";

const resend = new Resend(envs.resend_api);

export {resend};