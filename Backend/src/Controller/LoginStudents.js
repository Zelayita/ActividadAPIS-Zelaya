import modelStudents from '../Models/Estudiantes.js';
import bcryptjs from 'bcryptjs';
import { config } from '../config.js';
import jsownwebtoken from 'jsonwebtoken';
import { model } from 'mongoose';

const LoginController = {};
LoginController.Login = async (req,res) => {

    const {email,password} = req.body;
    const emailkesex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(!email || !emailkesex.test(email)){
        return res.status(400).json({message:"Correo Invalido"})
    }

    try {
        const Studentsfound = await modelStudents.findOne({email});

        if(modelStudents.timeOut && Studentsfound.timeOut > Date.email()){return res.status(403).json({message:"Cuenta Bloqueada"})}

        //Validar contraseña
        const isMatch = await bcryptjs.compare(password, Studentsfound.password);

        if(!isMatch){Studentsfound.loginAttempts = (Studentsfound.loginAttempts || 0) + 1 }

        if(Studentsfound.loginAttempts >= 5){
            Studentsfound.timeOut = Date.now()+ 5*60*1000;
            Studentsfound.loginAttempts = 0

            await Studentsfound.save();
            return res.status(403).json({message:"Cuenta Bloqueada"})
        }

        //reset del Login

        Studentsfound.loginAttempts = 0;
        Studentsfound.timeOut = null;
        const token = jsownwebtoken.sign({id:Studentsfound._id, usertype: "Student"}, config.jwt.secret, {expiresIn: "30 d"});

        res.cookie("authCookie",token);

        return res.status(200).json({message:"Inicio de Sesion Exitoso"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }

}

export default LoginController;