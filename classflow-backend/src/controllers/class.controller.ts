
import type { Request, Response } from "express";

import * as classService from "../services/class.service.js";

import {
  createClassSchema,
  updateClassSchema,
} from "../validators/class.validator.js";

// Criar uma turma
export async function createClass(
  req: Request,
  res: Response
): Promise<void> {
  const validation = createClassSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      status: "error",
      message: "Dados da turma inválidos.",
      errors: validation.error.issues,
    });
    return;
  }

  const classroom = await classService.createClass(validation.data);

  res.status(201).json({
    status: "success",
    message: "Turma criada com sucesso.",
    data: classroom,
  });
}

// Listar todas as turmas
export async function getClasses(
  _req: Request,
  res: Response
): Promise<void> {
  const classrooms = await classService.getClasses();

  res.status(200).json({
    status: "success",
    results: classrooms.length,
    data: classrooms,
  });
}

// Consultar uma turma pelo ID
export async function getClassById(
  req: Request,
  res: Response
): Promise<void> {
  const classroom = await classService.getClassById(
    String(req.params.id)
  );

  res.status(200).json({
    status: "success",
    data: classroom,
  });
}

// Atualizar uma turma
export async function updateClass(
  req: Request,
  res: Response
): Promise<void> {
  const validation = updateClassSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      status: "error",
      message: "Dados de atualização inválidos.",
      errors: validation.error.issues,
    });
    return;
  }

  const classroom = await classService.updateClass(
   String(req.params.id),
    validation.data
  );

  res.status(200).json({
    status: "success",
    message: "Turma atualizada com sucesso.",
    data: classroom,
  });
}

// Desativar uma turma
export async function deactivateClass(
  req: Request,
  res: Response
): Promise<void> {
  const classroom = await classService.deactivateClass(
    String(req.params.id)
  );

  res.status(200).json({
    status: "success",
    message: "Turma desativada com sucesso.",
    data: classroom,
  });
}

 // Reativar uma turma
export async function activateClass(
  req: Request,
  res: Response
): Promise<void> {
  const classroom = await classService.activateClass(
    String(req.params.id)
  );

  res.status(200).json({
    status: "success",
    message: "Turma reativada com sucesso.",
    data: classroom,
  });
}


