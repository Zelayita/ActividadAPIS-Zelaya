import modelProfes from '../Models/Profesores.js';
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
        const ProfesorFound = await modelProfes.findOne({email});

        if(ProfesorFound.timeOut && ProfesorFound.timeOut > Date.email()){return res.status(403).json({message:"Cuenta Bloqueada"})}

        //Validar contraseña
        const isMatch = await bcryptjs.compare(password, ProfesorFound.password);

        if(!isMatch){ProfesorFound.loginAttempts = (ProfesorFound.loginAttempts || 0) + 1 }

        if(ProfesorFound.loginAttempts >= 5){
            ProfesorFound.timeOut = Date.now()+ 5*60*1000;
            ProfesorFound.loginAttempts = 0

            await ProfesorFound.save();
            return res.status(403).json({message:"Cuenta Bloqueada"})
        }

        //reset del Login

        ProfesorFound.loginAttempts = 0;
        ProfesorFound.timeOut = null;
        const token = jsownwebtoken.sign({id:ProfesorFound._id, usertype: "Student"}, config.jwt.secret, {expiresIn: "30 d"});

        res.cookie("authCookie",token);

        return res.status(200).json({message:"Inicio de Sesion Exitoso"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }

}

export default LoginController;