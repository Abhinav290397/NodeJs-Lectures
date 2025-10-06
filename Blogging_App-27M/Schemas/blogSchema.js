const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const blogSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 100,
    },
    textBody: {
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 1000,
    },
    creationTimeDate: {
        type: String,
        required: true
    },
    userId: {
        type: Schema.Types.ObjectId, //When we have to initialized as object id.
        required: true,
        // ref: 'user'   //foreign key to user collection.
    }
});
module.exports = mongoose.model("blog", blogSchema);