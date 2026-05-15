import e from "express";
import LoginController from "../Controller/LoginStudents.js";

const router = e.Router();
router.route("/").post(LoginController.Login);

export default router;