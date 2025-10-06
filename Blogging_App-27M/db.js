const mongoose = require("mongoose");
const cli = require("cli-color");  //npm i cli-color (Just to get colorful terminal for better readibility of logs)

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log(cli.green.bold("MongoDb connected successfully"));
}).catch((err) => {
    console.log(cli.bgRed(err));
});