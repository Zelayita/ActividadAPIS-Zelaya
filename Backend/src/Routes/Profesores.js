import express from 'express';
import ControllerProfesor from '../Controller/ControllerProfesor.js'

const router = express.Router();
router.route("/")
.get(ControllerProfesor.GetProfesores)

router.route("/:id")
.put(ControllerProfesor.UpdateProfesores)
.delete(ControllerProfesor.DeleteProfesores);


export default router;