import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";

import type {
  CreateStudentInput,
  UpdateStudentInput,
} from "../validators/student.validator.js";