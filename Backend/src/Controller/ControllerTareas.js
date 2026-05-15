import Tareasmodel from "../Models/tareas.js";

const TareasController = {};

TareasController.Gettareas = async (req,res) => {
    try {
        const tareas = await Tareasmodel.find();
        return res.status(200).json(tareas);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message:"Internal Server Error"})
    }
};


//Insert
TareasController.InsertTareas = async (req, res) => {
    try {
        
    const {tittle,description,duedate,priority,status} = req.body;
    const newTarea = new Tareasmodel({tittle,description,duedate,priority,status});
    
    await newTarea.save();

    res.status(200).json({message:"Tarea Saved"})
    } catch (error) {
        console.log("error",error);
        return res.status(500).json({message:"Internal Server Error"})
    }
};

//Update
TareasController.UpdateTareas = async (req,res) => {
    try {
        
        const {tittle,description,duedate,priority,status} = req.body;


        await Tareasmodel.findByIdAndUpdate(req.params.id, {tittle,description,duedate,priority,status}, {new:true});

        res.status(200).json({message:"tareas Updated"})

    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

//Delete
TareasController.Deletetareas = async (req,res) => {
    try {
        await Tareasmodel.findByIdAndDelete(req.params.id);
        res.status(200).json("Tareas Deleted")
    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export default TareasController;

