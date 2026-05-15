import e from "express";
import registerStudents from "../Controller/RegistrarEstudiante.js";

const router = e.Router();
router.route("/")
.post(registerStudents.Register);
router.route("/VerifyCodeEmail")
.post(registerStudents.VerifyCode);

export default router;