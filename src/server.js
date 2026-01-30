import { buildApp } from "./app.js";
const app = buildApp();
app.listen({ port: process.env.PORT || 8989 });
