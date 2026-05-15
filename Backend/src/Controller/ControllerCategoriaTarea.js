import categoriaTareasmodel from "../Models/categoriaTareas.js";

const categoriaTareasController = {};

categoriaTareasController.Gettareas = async (req,res) => {
    try {
        const tareas = await categoriaTareasmodel.find();
        return res.status(200).json(tareas);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message:"Internal Server Error"})
    }
};


//Insert
categoriaTareasController.InsertTareas = async (req, res) => {
    try {
        
    const {categoryName,description,color,isActive} = req.body;
    const newTarea = new categoriaTareasmodel({categoryName,description,color,isActive});
    
    await newTarea.save();

    res.status(200).json({message:"Categoria Tarea Saved"})
    } catch (error) {
        console.log("error",error);
        return res.status(500).json({message:"Internal Server Error"})
    }
};

//Update
categoriaTareasController.UpdateTareas = async (req,res) => {
    try {
        
        const {categoryName,description,color,isActive} = req.body;


        await categoriaTareasmodel.findByIdAndUpdate(req.params.id, {categoryName,description,color,isActive}, {new:true});

        res.status(200).json({message:"Categoria tareas Updated"})

    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

//Delete
categoriaTareasController.Deletetareas = async (req,res) => {
    try {
        await categoriaTareasmodel.findByIdAndDelete(req.params.id);
        res.status(200).json("Categoria Tareas Deleted")
    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export default categoriaTareasController;


