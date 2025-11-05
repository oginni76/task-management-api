import { Router } from "express";
import { validateReg, validateLogin } from "../middleware/validate";
import { registerUser, loginUser } from "../controllers/authController";

const router = Router();

router.post('/register', validateReg, registerUser);
router.post('/login', validateLogin, loginUser );

export default router;