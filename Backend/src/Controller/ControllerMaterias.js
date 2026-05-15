import materiasmodel from "../Models/materias.js";

const materiasController = {};

//Select 
materiasController.GetMaterias = async (req,res) => {
    try {
        const tareas = await materiasmodel.find();
        return res.status(200).json(tareas);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message:"Internal Server Error"})
    }
};

//Insert
materiasController.InsertMaterias = async (req, res) => {
    try {
        
    const {subjectName,teacherId,isAvailable} = req.body;
    const newTarea = new materiasmodel({subjectName,teacherId,isAvailable});
    
    await newTarea.save();

    res.status(200).json({message:"Materia Saved"})
    } catch (error) {
        console.log("error",error);
        return res.status(500).json({message:"Internal Server Error"})
    }
};

//Update
materiasController.UpdateMaterias = async (req,res) => {
    try {
        
        const {subjectName,teacherId,isAvailable} = req.body;


        await materiasmodel.findByIdAndUpdate(req.params.id, {subjectName,teacherId,isAvailable}, {new:true});

        res.status(200).json({message:"Materias Updated"})

    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

//Delete
materiasController.DeleteMaterias = async (req,res) => {
    try {
        await materiasmodel.findByIdAndDelete(req.params.id);
        res.status(200).json("Materias Deleted")
    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export default materiasController;