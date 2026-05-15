import profesmodel from "../Models/Profesores.js";

const ControllerProfesores = {};

//Select
ControllerProfesores.GetProfesores = async (req,res) => {
    try {
        const profes = await profesmodel.find();
        return res.status(200).json(profes);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message:"Internal Server Error"})
    }
};


//Update
ControllerProfesores.UpdateProfesores = async (req,res) => {
    try {
        
        const {name,lastname,email,password,phone,speciality,isActive,isVerified,loginAttempts,timeOut} = req.body;


        await profesmodel.findByIdAndUpdate(req.params.id, {name,lastname,email,password,phone,speciality,isActive,isVerified,loginAttempts,timeOut}, {new:true});

        res.status(200).json({message:"Profesores Updated"})

    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

//Delete
ControllerProfesores.DeleteProfesores = async (req,res) => {
    try {
        await profesmodel.findByIdAndDelete(req.params.id);
        res.status(200).json("Profesores Deleted")
    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}


export default ControllerProfesores;
