import express from 'express';
import ControllerMaterias from '../Controller/ControllerMaterias.js'

const router = express.Router();
router.route("/")
.get(ControllerMaterias.GetMaterias)
.post(ControllerMaterias.InsertMaterias);

router.route("/:id")
.put(ControllerMaterias.UpdateMaterias)
.delete(ControllerMaterias.DeleteMaterias);


export default router;


