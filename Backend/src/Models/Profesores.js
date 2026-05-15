import { Schema, model } from "mongoose";
/**
 * name,lastname,email,password,phone,speciality,isActive,isVerified,loginAttempts,timeOut
 * 
 *  "name": "Diego Alberto",
    "lastname": "López Zelaya",
    "email": "diegolopez24zelaya@gmail.com",
    "password": "Zelaya1234",
    "phone":"7519-4471",
    "speciality":"Software",
    "isActive":true,
    "isVerified": false,
    "loginAttempts":0,
    "timeOut":null
 */
const ProfesSchema = new Schema (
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
        phone:{
            type: String
        },
        speciality:{
            type: String
        },
        isActive:{
            type: Boolean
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

export default model("Profesores", ProfesSchema);