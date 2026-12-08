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

  // Verificar se o número de processo já está registado.
  const existingStudent = await prisma.student.findUnique({
    where: { processNumber: data.processNumber },
  });

  if (existingStudent) {
    throw new AppError(
      "Este número de processo já está registado.",
      409
    );
  }

  return prisma.student.create({
    data,
  });
}

// Listar estudantes de uma turma.
export async function getStudents(classId: string) {
  const classroom = await prisma.class.findUnique({
    where: { id: classId },
  });

  if (!classroom) {
    throw new AppError("Turma não encontrada.", 404);
  }

  return prisma.student.findMany({
    where: {
      classId,
      deletedAt: null,
    },
    orderBy: [
      { firstName: "asc" },
      { lastName: "asc" },
    ],
  });
}

// Consultar estudante por ID.
export async function getStudentById(id: string) {
  const student = await prisma.student.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!student) {
    throw new AppError("Estudante não encontrado.", 404);
  }

  return student;
}

// Actualizar estudante.
export async function updateStudent(
  id: string,
  data: UpdateStudentInput
) {
  const student = await prisma.student.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!student) {
    throw new AppError("Estudante não encontrado.", 404);
  }

  if (data.processNumber) {
    const existingStudent = await prisma.student.findFirst({
      where: {
        processNumber: data.processNumber,
        NOT: { id },
      },
    });

    if (existingStudent) {
      throw new AppError(
        "Este número de processo já está registado.",
        409
      );
    }
  }

  return prisma.student.update({
    where: { id },
    data,
  });
}

// Desactivar estudante.
export async function deactivateStudent(id: string) {
  const student = await prisma.student.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!student) {
    throw new AppError("Estudante não encontrado.", 404);
  }

  if (student.status === "INACTIVE") {
    throw new AppError("Este estudante já está inativo.", 400);
  }

  return prisma.student.update({
    where: { id },
    data: {
      status: "INACTIVE",
      deletedAt: new Date(),
    },
  });
}