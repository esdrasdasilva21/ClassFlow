
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { errorMiddleware } from "./middlewares/error.middleware.js";
const app = express();

// Segurança HTTP
app.use(helmet());

// Comunicação entre aplicações
app.use(cors());


// Processamento de requisições
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// Rota inicial de verificação
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "API a funcionar",
  });
});

//erro de rotas
app.use(errorMiddleware);
export default app;
