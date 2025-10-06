const mongoose = require("mongoose");
const { type } = require("os");
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    username: {
        type: String,
        required: true,
        unique: true,
        minLength: 3,
        maxLength: 50
    },
    password: {
        type: String,
        required: true,
        select: false,
    }
});
//convert the schema into model
module.exports = mongoose.model("user", userSchema); //As we are not storing this in variable and exporting, so we have to use filename as variable.