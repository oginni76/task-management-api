import { Router } from "express";
import { createTask, listTask } from "../controllers/taskController";
import { authenticateJWT } from "../middleware/auth";
import { validateCreateTask, validateListTasks } from "../middleware/validate";


const router = Router();


router.post('/', authenticateJWT, validateCreateTask, createTask);
router.get('/', authenticateJWT, validateListTasks, listTask)

export default router;