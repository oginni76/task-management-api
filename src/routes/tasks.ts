import { Router } from "express";
import { createTask } from "../controllers/taskController";
import { authenticateJWT } from "../middleware/auth";
import { validateTask } from "../middleware/validate";


const router = Router();

router.post('/', authenticateJWT, validateTask, createTask,);

export default router;