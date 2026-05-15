import { Schema, model } from "mongoose";

const MateriasSchema = new Schema (
    {
        subjectName:{
            type:String
        },
        teacherId:{
            type:Number
        },
        isAvailable:{
            type: Boolean
        },
    },
    {
        timestamps:true,
        strict:false
    },
);

export default model("Materias", MateriasSchema);