
import { z } from "zod";

export const createClassSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "O nome da turma deve ter pelo menos 2 caracteres.")
    .max(100, "O nome da turma não pode ultrapassar 100 caracteres."),

  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(3, "O código deve ter pelo menos 3 caracteres.")
    .max(30, "O código não pode ultrapassar 30 caracteres.")
    .regex(
      /^[A-Z0-9_-]+$/,
      "O código só pode conter letras, números, hífen e underscore."
    ),

  academicYear: z
    .string()
    .trim()
    .min(4, "O ano académico deve ter pelo menos 4 caracteres.")
    .max(20, "O ano académico não pode ultrapassar 20 caracteres."),

  description: z
    .string()
    .trim()
    .max(5000, "A descrição não pode ultrapassar 5000 caracteres.")
    .nullable()
    .optional(),
});

export const updateClassSchema = createClassSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Deves fornecer pelo menos um campo para actualizar."
  );

export type CreateClassInput = z.infer<typeof createClassSchema>;

export type UpdateClassInput = z.infer<typeof updateClassSchema>;
