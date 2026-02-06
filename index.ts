import { start } from "./src/server.ts";


start(parseInt(process.env.PORT ?? '3000', 10));
