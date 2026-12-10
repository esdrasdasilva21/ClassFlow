
import { Router } from "express";

import {
  createClass,
  getClasses,
  getClassById,
  updateClass,
  activateClass,
  deactivateClass,
} from "../controllers/class.controller.js";

const router = Router();
// Criar uma turma.
router.post("/", createClass);

// Listar todas as turmas.
router.get("/", getClasses);

// Consultar uma turma pelo ID.
router.get("/:id", getClassById);

// Actualizar uma turma.
router.patch("/:id", updateClass);

// Activar uma turma.
router.patch("/:id/activate", activateClass);

// Desactivar uma turma.
router.patch("/:id/deactivate", deactivateClass);

export default router;
