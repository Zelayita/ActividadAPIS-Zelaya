import { Schema, model } from "mongoose";

const TareasSchema = new Schema (
    {
        tittle:{
            type:String
        },
        description:{
            type:String
        },
        duedate:{
            type: Date
        },
        priority:{
            type: String
        },
        status:{
            type: Boolean
        },
    },
    {
        timestamps:true,
        strict:false
    },
);

export default model("Tareas", TareasSchema);