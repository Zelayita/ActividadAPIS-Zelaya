import e from "express";
import registerprofesor from "../Controller/RegistrarProfesor.js";

const router = e.Router();
router.route("/")
.post(registerprofesor.Register);
router.route("/VerifyCodeEmail")
.post(registerprofesor.VerifyCode);

export default router;