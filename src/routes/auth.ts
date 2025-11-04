import { Router } from "express";
import { validateReg } from "../middleware/validate";
import { registerUser } from "../controllers/authController";

const router = Router();
router.post('/register', validateReg, registerUser);

export default router;