import nodemailer from 'nodemailer';
import crypto from 'crypto';
import jsonwebtoken from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

import modelsEstudiantes from '../Models/Estudiantes.js';

import { config } from '../config.js';

const registerStudents = {};

registerStudents.Register = async (req,res) => {
    const {name,lastname,email,password,birthdate,phone,grade,isVerified, loginAttempts, timeOut} = req.body;
    try {
        const existStudents = await modelsEstudiantes.findOne({email});
        if(existStudents){
            return res.status(400).json({message:"Este Estudiante ya existe"});
        }
        
        const passwordHashed = await bcrypt.hash(password,10);
        const randomNumber = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign({randomNumber,name,lastname,email,password:passwordHashed,birthdate,phone,grade,isVerified, loginAttempts, timeOut}, config.jwt.secret, {expiresIn: "15m"});

        res.cookie("RegisterCookie",token,{maxAge: 15*60*1000});

        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user: config.email.user_email,
                pass: config.email.user_password,
            },
        });

        const mailOptions = {
            from: config.email.user_email,
            to:email,
            subject: "Verificación de Cuenta",
            text:"Para Verificar tu Cuenta introduce este Codigo " + randomNumber + " expira en 15 minutos." ,
        };

        transporter.sendMail(mailOptions,(error,info) => {
            if(error){
                console.log("error" + error);
                return res.status(500).json({message:"error" + error})
            }

            return res.status(200).json({message:"Codigo Enviado a su Correo"});
        });

    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message:"Internal Server Error" + error})
    }
}



registerStudents.VerifyCode = async (req,res) => {
    try {
        const {verificationCodeRequest} = req.body;
        const token = req.cookies.RegisterCookie;
        const decoded = jsonwebtoken.verify(token, config.jwt.secret);

        const {randomNumber: storedCode, name, lastname, email, password, birthdate, phone, grade, isVerified, loginAttempts, timeOut} = decoded;
        if(verificationCodeRequest !== storedCode){
            return res.status(400).json({message:"Codigo Invalido"});
        }

        const newRegister = new modelsEstudiantes({name,lastname,email,password,birthdate,phone,grade,isVerified: true, loginAttempts, timeOut})

        await newRegister.save();

        res.clearCookie("RegisterCookie");

        return res.status(200).json({message:"Se ha registrado el Codigo"})

    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export default registerStudents;