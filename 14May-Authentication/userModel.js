//Creating Schema.
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

//basic schema.
const userSchema = new Schema({
    name:{
        type: String, 
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:"true",
    },
    password:{
        type:String,
        required:true,
    }, 
});

//Now convert the above schema into model.
 const userModel = mongoose.model('user', userSchema);

 //now we have to export this userModel.
 module.exports = userModel;