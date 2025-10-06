console.log("Hii from Server");

const express = require('express');

const mongoose = require('mongoose');

const userModel =  require("./userModel");

//constants
const app = express();
const PORT = 8000;
const MONGO_URI = `mongodb+srv://Abhinav:7754@cluster0.zxhglu7.mongodb.net/mayTestDb`;

//db connection
mongoose.connect(MONGO_URI).then(() => {                //npm i mongoose
    console.log("MongoDB connected successfully");
}).catch((err) => {
    console.log(err);
});

//middlewares
app.use(express.urlencoded({extended: true})); //This is used when we get data  from Form in form of url-encode.
app.use(express.json());  //It is used when we get data from axios,fetch,postman.

//APIs
app.get("/", (req,res) => {                   //This is the API.
    console.log("Tommy");
    return res.send("Server is running..........!!");
});

app.get('/get-form', (req,res) => {
    return res.send(`<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>User Form</h1>
        <form action='/form_submit' method='POST'>          
            <label for="name">Name</label> 
            <input type="text" name="name"/>
            <br>
            <label for="email">Email</label>
            <input type="email" name="email"/>
            <br>
            <label for="mobile">Mobile</label>
            <input type="number" name="mobile"/>
            <br>
            <button type="submit">Submit</button>
        </form>
    </body>
    </html>`)
});

app.post('/form_submit', async(req,res) => {  //This api will be callled when we submitted the above form.
    console.log(req.body); //It will print the data using which we make a request.

    const nameC =  req.body.name;  //nameC -> C is for client
    const emailC = req.body.email;
    const passwordC = req.body.password;
    //initialize the schema ---> means creating an object userSchema and with help of that object we will call the method which will store the data in db.
    const userObj = new userModel({
        //schema(keys) : values(client)
        name: nameC,
        email: emailC,
        password : passwordC,
    });
    console.log(userObj);

    //obj ---> save().
    try{
        const userDb = await userObj.save();
        console.log(userDb);
        return res.status(201).json(userDb)
    }
    catch(err){
        console.log(err);
        return res.status(500).json(err); //500 -> Server side error.
    }
})

app.listen(PORT, () => {
    console.log(`Tumhara Server port: ${PORT} pr chal raha h!!`);
});