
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


export async function getStudents(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const classId = req.params.classId;

    if (typeof classId !== "string" || classId.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Identificador da turma inválido.",
      });
    }

    const students = await studentService.getStudents(classId);

    return res.status(200).json({
      success: true,
      data: students,
    });
  } catch (error) {
    next(error);
  }
}


export async function getStudentById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || id.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Identificador do estudante inválido.",
      });
    }

    const student = await studentService.getStudentById(id);

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
}



export async function updateStudent(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || id.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Identificador do estudante inválido.",
      });
    }

    const student = await studentService.updateStudent(id, req.body);

    return res.status(200).json({
      success: true,
      message: "Dados do estudante actualizados com sucesso.",
      data: student,
    });
  } catch (error) {
    next(error);
  }
}


export async function deactivateStudent(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || id.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Identificador do estudante inválido.",
      });
    }

    const student = await studentService.deactivateStudent(id);

    return res.status(200).json({
      success: true,
      message: "Estudante desactivado com sucesso.",
      data: student,
    });
  } catch (error) {
    next(error);
  }
}

