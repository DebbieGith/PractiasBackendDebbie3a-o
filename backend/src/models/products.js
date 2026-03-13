/*
    Campos:
        name
        description
        price 
        stock
*/

// esto es lo primero que se hace
import { Schema, model } from "mongoose";

const productsShema = new Schema({
    name:{
        type: String
    },
    description:{
        type: String
    },
    price:{
        type: Number
    },
    stock:{
        type: Number
    }

},{
    timestamps: true,
    strict: false
}

)

export default model("Products", productsShema)