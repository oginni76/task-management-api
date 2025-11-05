import { Router } from "express";
import { createTask, deleteTask, listTask, updateTask } from "../controllers/taskController";
import { authenticateJWT } from "../middleware/auth";
import { validateCreateTask, validateDeleteTask, validateListTasks, validateUpdateTask } from "../middleware/validate";


const router = Router();


router.post('/', authenticateJWT, validateCreateTask, createTask);
router.get('/', authenticateJWT, validateListTasks, listTask);
router.put('/:id', authenticateJWT, validateUpdateTask, updateTask);
router.delete('/:id', authenticateJWT, validateDeleteTask, deleteTask)

export default router;