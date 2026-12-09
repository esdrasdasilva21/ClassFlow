
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  let statusCode = 500;
  let message = "Ocorreu um erro interno no servidor.";
  let errors: AppError["errors"];

  if (error instanceof AppError) {
    statusCode = error.statusCode;

    if (error.isOperational) {
      message = error.message;
      errors = error.errors;
    }
  }

  // Registar o erro para diagnóstico no servidor.
  console.error("[ERROR]", error);

  res.status(statusCode).json({
    status: "error",
    message,
    ...(errors ? { errors } : {}),
  });
}
