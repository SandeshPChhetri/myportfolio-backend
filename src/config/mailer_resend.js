import { Resend } from "resend";
import { envs } from "./envConfig";

const resend = new Resend(envs.resend_api);

export {resend};