import express from 'express';
import ControllerTareas from '../Controller/ControllerTareas.js'

const router = express.Router();
router.route("/")
.get(ControllerTareas.Gettareas)
.post(ControllerTareas.InsertTareas);

router.route("/:id")
.put(ControllerTareas.UpdateTareas)
.delete(ControllerTareas.Deletetareas);


export default router;