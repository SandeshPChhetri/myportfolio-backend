import { envs } from "./config/envConfig.js";

import { app } from "./app.js";

const PORT = envs.port || 3000;

const startServer = ()=>{
    app.listen(PORT,()=> console.log(`welcome! listening to port ${PORT}`))
}

startServer();