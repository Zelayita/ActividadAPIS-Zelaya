import { Schema, model } from "mongoose";

/**
 * name,lastname,email,password,birthdate,phone,grade,isVerified, loginAttempts, timeOut
 * 
 *  "name": "Diego Alberto",
    "lastname": "López Zelaya",
    "email": "diegolopez24zelaya@gmail.com",
    "password": "Zelaya1234",
    "birthdate":"2008-01-24",
    "phone":"7519-4471",
    "grade":"Tercer Año de Bachillerato",
    "isVerified": false,
    "loginAttempts":0,
    "timeOut":null
 * 
 */

const EstudiantesSchema = new Schema (
    {
        name:{
            type:String
        },
        lastname:{
            type:String
        },
        email:{
            type: String
        },
        password:{
            type: String
        },
        birthdate:{
            type: Date
        },
        phone:{
            type: String
        },
        grade:{
            type: String
        },
        isVerified:{
            type: Boolean
        },
        loginAttempts:{
            type: Number
        },
        timeOut:{
            type: Date
        },
    },
    {
        timestamps:true,
        strict:false
    },
);

export default model("Estudiantes", EstudiantesSchema);