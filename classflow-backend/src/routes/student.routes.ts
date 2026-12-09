
import { Router } from "express";

import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deactivateStudent,
} from "../controllers/student.controller.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

// Registar estudante.
router.post("/", createStudent);

// Listar estudantes de uma turma.
router.get("/class/:classId", getStudents);

// Consultar estudante por ID.
router.get("/:id", getStudentById);

// Actualizar estudante.
router.patch("/:id", updateStudent);

// Desactivar estudante.
router.patch("/:id/deactivate", deactivateStudent);

export default router;