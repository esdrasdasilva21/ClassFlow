import { Router } from "express";

import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deactivateStudent,
} from "../controllers/student.controller.js";

import { validate } from "../middlewares/validate.middleware.js";

import {
  createStudentSchema,
  updateStudentSchema,
} from "../validators/student.validator.js";

const router = Router();

// Registar estudante.
router.post("/", validate(createStudentSchema), createStudent);


// Listar estudantes de uma turma.
router.get("/class/:classId", getStudents);

// Consultar estudante por ID.
router.get("/:id", getStudentById);

// Actualizar estudante.
router.patch("/:id", validate(updateStudentSchema), updateStudent);

// Desactivar estudante.
router.patch("/:id/deactivate", deactivateStudent);

export default router;