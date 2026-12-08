import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";

import type {
  CreateStudentInput,
  UpdateStudentInput,
} from "../validators/student.validator.js";

// Criar estudante.
export async function createStudent(data: CreateStudentInput) {
  // Verificar se a turma existe.
  const classroom = await prisma.class.findUnique({
    where: { id: data.classId },
  });
 if (!classroom) {
    throw new AppError("Turma não encontrada.", 404);
  }

  if (!classroom.isActive) {
    throw new AppError(
      "Não é possível adicionar estudantes a uma turma inativa.",
      400
    );
  }