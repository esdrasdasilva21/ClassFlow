
import type { Request, Response, NextFunction } from "express";

import * as studentService from "../services/student.service.js";

// Criar estudante.
export async function createStudent(
  req: Request,
  res: Response,
  next: NextFunction
)