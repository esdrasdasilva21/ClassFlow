
import express from "express";
import cors from "cors";
import helmet from "helmet";

import apiRoutes from "./routes/index.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

// Segurança HTTP
app.use(helmet());

// Comunicação entre aplicações
app.use(cors());

// Processamento de requisições
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// Rotas da API
app.use("/api", apiRoutes);

// Tratamento global de erros
app.use(errorMiddleware);

export default app;
