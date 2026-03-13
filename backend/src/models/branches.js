/*
    Campos:
        name
        adress
        schedule
        isActiva
*/

// esto es lo primero que se hace
import { Schema, model } from "mongoose";

const branchesShema = new Schema({
    name:{
        type: String
    },
    adress:{
        type: String
    },
    schedule:{
        type: String
    },
    isActive:{
        type: Boolean
    }

},{
    timestamps: true,
    strict: false 
}

)

export default model("Branches", branchesShema)