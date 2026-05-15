import estudiantesmodel from "../Models/Estudiantes.js";

const ControllerEstudiantes = {};


//Select
ControllerEstudiantes.GetEstudiantes = async (req,res) => {
    try {
        const estudiantes = await estudiantesmodel.find();
        return res.status(200).json(estudiantes);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message:"Internal Server Error"})
    }
};


//Update
ControllerEstudiantes.UpdateEstudiantes = async (req,res) => {
    try {
        
        const {name,lastname,email,password,birthdate,phone,grade,isVerified, loginAttempts, timeOut} = req.body;


        await estudiantesmodel.findByIdAndUpdate(req.params.id, {name,lastname,email,password,birthdate,phone,grade,isVerified, loginAttempts, timeOut}, {new:true});

        res.status(200).json({message:"Estudiantes Updated"})

    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

//Delete
ControllerEstudiantes.DeleteEstudiantes = async (req,res) => {
    try {
        await estudiantesmodel.findByIdAndDelete(req.params.id);
        res.status(200).json("Estudiantes Deleted")
    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}


export default ControllerEstudiantes;
