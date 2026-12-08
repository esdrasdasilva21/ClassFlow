
import { Router } from "express";

import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deactivateStudent,
} from "../controllers/student.controller.js";

const router = Router();

// Registar estudante.
router.post("/", createStudent);

// Listar estudantes de uma turma.
router.get("/class/:classId", getStudents);