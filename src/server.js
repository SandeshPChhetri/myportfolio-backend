import { envs } from "./config/envConfig.js";

import { app } from "./app.js";

const startServer = ()=>{
    app.listen(envs.port,()=> console.log(`welcome! listening to port ${envs.port}`))
}

startServer();