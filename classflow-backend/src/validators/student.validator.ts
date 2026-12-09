
import { z } from "zod";

// Validação para criação de estudantes.
export const createStudentSchema = z.object({
  processNumber: z
    .string()
    .trim()
    .min(1, "O número de processo é obrigatório.")
    .max(50, "O número de processo não pode exceder 50 caracteres.")
    .regex(
      /^[0-9]+$/,
      "O número de processo deve conter apenas números."
    ),

  firstName: z
    .string()
    .trim()
    .min(2, "O primeiro nome deve ter pelo menos 2 caracteres.")
    .max(100, "O primeiro nome não pode exceder 100 caracteres."),

  lastName: z
    .string()
    .trim()
    .min(2, "O apelido deve ter pelo menos 2 caracteres.")
    .max(100, "O apelido não pode exceder 100 caracteres."),

  phone: z
    .string()
    .trim()
    .max(30, "O número de telefone não pode exceder 30 caracteres.")
    .nullable()
    .optional(),

  classId: z
    .string()
    .uuid("O identificador da turma deve ser um UUID válido."),

  status: z
    .enum(["ACTIVE", "INACTIVE", "UNCONFIRMED"])
    .optional(),
});

// Validação para atualização de estudantes.
export const updateStudentSchema = createStudentSchema
  .omit({
    classId: true,
  })
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Deves fornecer pelo menos um campo para atualizar."
  );

export type CreateStudentInput = z.infer<
  typeof createStudentSchema
>;

export type UpdateStudentInput = z.infer<
  typeof updateStudentSchema
>;
