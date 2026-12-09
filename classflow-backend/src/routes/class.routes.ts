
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

// Criar uma turma
router.post("/", createClass);

// Listar todas as turmas.
router.get("/", getClasses);

// Consultar uma turma pelo ID.
router.get("/:id", getClassById);

// Atualizar uma turma.
router.patch("/:id", updateClass);

// Desativar uma turma.
router.patch("/:id/deactivate", deactivateClass);

router.patch("/:id/activate", activateClass);

export default router;
