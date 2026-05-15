import e from "express";
import LoginController from "../Controller/LoginProfesor.js";

const router = e.Router();
router.route("/").post(LoginController.Login);

export default router;