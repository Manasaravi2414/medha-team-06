import express from "express";
import { signup, login } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup/:role", signup);
router.post("/login/:role", login);

export default router;