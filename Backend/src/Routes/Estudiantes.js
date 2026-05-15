import express from 'express';
import ControllerEstudiantes from '../Controller/ControllerEstudiantes.js'

const router = express.Router();
router.route("/")
.get(ControllerEstudiantes.GetEstudiantes)

router.route("/:id")
.put(ControllerEstudiantes.UpdateEstudiantes)
.delete(ControllerEstudiantes.DeleteEstudiantes);


export default router;
