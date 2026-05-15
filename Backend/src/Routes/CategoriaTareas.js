import express from 'express';
import ControllerCategoriaTareas from '../Controller/ControllerCategoriaTarea.js'

const router = express.Router();
router.route("/")
.get(ControllerCategoriaTareas.Gettareas)
.post(ControllerCategoriaTareas.InsertTareas);

router.route("/:id")
.put(ControllerCategoriaTareas.UpdateTareas)
.delete(ControllerCategoriaTareas.Deletetareas);


export default router;