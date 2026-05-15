import { Schema, model } from "mongoose";

const TareasSchema = new Schema (
    {
        categoryName:{
            type:String
        },
        description:{
            type:String
        },
        color:{
            type: String
        },
        isActive:{
            type: Boolean
        },
    },
    {
        timestamps:true,
        strict:false
    },
);

export default model("Categoria Tareas", TareasSchema);