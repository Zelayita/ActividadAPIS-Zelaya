import e from "express";
import logoutController from "../Controller/LogOut.js";
 
const router= e.Router();

router.route("/").post(logoutController.Logout);


export default router;