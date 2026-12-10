
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";

import type {
  CreateClassInput,
  UpdateClassInput,
} from "../validators/class.validator.js";

// Verificar códigos de erro do Prisma.
function isPrismaErrorCode(
  error: unknown,
  code: string
): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}

// Criar uma turma.
export async function createClass(data: CreateClassInput) {
  try {
    return await prisma.class.create({
      data: {
        ...data,
        description: data.description ?? null,
      },
    });
  } catch (error) {
    if (isPrismaErrorCode(error, "P2002")) {
      throw new AppError(
        "Já existe uma turma com este código.",
        409
      );
    }

    throw error;
  }
}

// Consultar todas as turmas activas.
export async function getClasses() {
  return prisma.class.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

// Consultar uma turma pelo ID.
export async function getClassById(id: string) {
  const classroom = await prisma.class.findUnique({
    where: {
      id,
    },
  });

  if (!classroom) {
    throw new AppError("Turma não encontrada.", 404);
  }

  return classroom;
}

// Actualizar uma turma.
export async function updateClass(
  id: string,
  data: UpdateClassInput
) {
  try {
    const result = await prisma.class.updateMany({
      where: {
        id,
        isActive: true,
      },
      data,
    });

    if (result.count === 0) {
      const classroom = await prisma.class.findUnique({
        where: {
          id,
        },
      });

      if (!classroom) {
        throw new AppError("Turma não encontrada.", 404);
      }

      throw new AppError(
        "Não é possível actualizar uma turma inactiva.",
        400
      );
    }

    return await prisma.class.findUniqueOrThrow({
      where: {
        id,
      },
    });
  } catch (error) {
    if (isPrismaErrorCode(error, "P2002")) {
      throw new AppError(
        "Já existe uma turma com este código.",
        409
      );
    }

    throw error;
  }
}

// Desactivar uma turma.
export async function deactivateClass(id: string) {
  const result = await prisma.class.updateMany({
    where: {
      id,
      isActive: true,
    },
    data: {
      isActive: false,
    },
  });

  if (result.count === 0) {
    const classroom = await prisma.class.findUnique({
      where: {
        id,
      },
    });

    if (!classroom) {
      throw new AppError("Turma não encontrada.", 404);
    }

    throw new AppError(
      "Esta turma já está inactiva.",
      400
    );
  }

  return prisma.class.findUniqueOrThrow({
    where: {
      id,
    },
  });
}

// Reactivar uma turma.
export async function activateClass(id: string) {
  const result = await prisma.class.updateMany({
    where: {
      id,
      isActive: false,
    },
    data: {
      isActive: true,
    },
  });

  if (result.count === 0) {
    const classroom = await prisma.class.findUnique({
      where: {
        id,
      },
    });

    if (!classroom) {
      throw new AppError("Turma não encontrada.", 404);
    }

    throw new AppError(
      "Esta turma já está activa.",
      400
    );
  }

  return prisma.class.findUniqueOrThrow({
    where: {
      id,
    },
  });
}
