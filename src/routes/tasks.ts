import { Router } from "express";
import { createTask, listTask, updateTask } from "../controllers/taskController";
import { authenticateJWT } from "../middleware/auth";
import { validateCreateTask, validateListTasks, validateUpdateTask } from "../middleware/validate";


const router = Router();


router.post('/', authenticateJWT, validateCreateTask, createTask);
router.get('/', authenticateJWT, validateListTasks, listTask)
router.put('/:id', authenticateJWT, validateUpdateTask, updateTask)

export default router;