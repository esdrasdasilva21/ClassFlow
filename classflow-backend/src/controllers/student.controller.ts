
import type { Request, Response, NextFunction } from "express";

import * as studentService from "../services/student.service.js";

// Criar estudante.
export async function createStudent(
  req: Request,
  res: Response,
  next: NextFunction
) {

 try {
    const student = await studentService.createStudent(req.body);

    return res.status(201).json({
      success: true,
      message: "Estudante registado com sucesso.",
      data: student,
    });
  } catch (error) {
    next(error);
  }
}

// Listar estudantes de uma turma.
export async function getStudents(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { classId } = req.params;

    const students = await studentService.getStudents(classId);

    return res.status(200).json({
      success: true,
      data: students,
    });
  } catch (error) {
    next(error);
  }
}
