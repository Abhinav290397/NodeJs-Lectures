console.log("Hii from Server");

const express = require('express'); //ES5
const mongoose = require('mongoose');
const userModel =  require("./userModel");
const session = require('express-session');
const mongodbSession = require('connect-mongodb-session')(session);

//constants
const app = express();
const PORT = 8000;
const MONGO_URI = `mongodb+srv://Abhinav:7754@cluster0.zxhglu7.mongodb.net/mayTestDb`;
const store = new mongodbSession({  //Here we just initialize an object of mongodbSession which only have info about db location.
    uri: MONGO_URI,
    collection: "sessions",
});

//db connection.
mongoose.connect(MONGO_URI).then(() => {                //npm i mongoose
    console.log("MongoDB connected successfully");
}).catch((err) => {
    console.log(err);
});

//middlewares
app.use(express.urlencoded({extended: true})); //This is used when we get data  from Form in form of url-encode.
app.use(express.json());  //It is used when we get data from axios,fetch,postman.

//initializing the session in middlewares-
app.use(session({  //Here the express-session comes and want to make the enteries,, so we have to give info about that.
    secret : "This is may-backend module",
    store: store,
    resave: false,
    saveUninitialized: false,
}));

//APIs
app.get("/", (req,res) => {                   //This is the API.
    console.log("Tommy");
    return res.send("Server is running..........!!");
});

app.get('/register', (req,res) => {
    return res.send(`<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Registration Form</h1>
        <form action='/register-user' method='POST'>              
            <label for="name">Name</label> 
            <input type="text" name="name"/>
            <br>
            <label for="email">Email</label>
            <input type="email" name="email"/>
            <br>
            <label for="password">Password</label>
            <input type="password" name="password"/> 
            <br>
            <button type="submit">Submit</button>
        </form>
    </body>
    </html>`)
});
app.post('/register-user', async(req,res) => {  //This api will be callled when we submitted the above form.

    console.log(req.body);

    const nameC = req.body.name;
    const emailC = req.body.email;
    const passwordC = req.body.password;

    //initialize the schema.
    const userObj = new userModel({
        //schema(keys) : values(Client)
        name: nameC,
        email: emailC,
        password: passwordC,
    });
    console.log(userObj);
    try{
        //const userObj = new userModel(req.body);   
        const userDb = await userObj.save();
        console.log(userDb);
        return res.status(201).json({message: "Register Successfully", data: userDb})
    }
    catch(err){
        console.log(err);
        return res.status(500).json(err); //500 -> Server side error.
    }
});

app.get('/login', (req,res) => {
    return res.send(`<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Login Form Form</h1>
        <form action='/login-user' method='POST'>              
            <label for="email">Email</label>
            <input type="email" name="email"/>
            <br>
            <label for="password">Password</label>
            <input type="password" name="password"/> 
            <br>
            <button type="submit">Submit</button>
        </form>
    </body>
    </html>`)
});
app.post('/login-user', async(req,res) => {
    console.log(req.body); //req.body vo hai jo hamne bhezi h server ko as a request(email,password)
try{
     //1.find the user from db with emailId.
    const userDb = await userModel.findOne({ email: req.body.email}); //It is the query. refer to mongoose queries on google.//Here we searching inside the db for field email.
    if(!userDb){
        return res.status(400).json("User not found"); //400 is client-side error becoz the email provided by client is not exists.
    } 

    //2.Now compare the password
    console.log(req.body.password, userDb.password); //userDb.password is the password that user given when he was registering. While req.body.password is the password which is given by user during login(which must be same as that of password given during registration).
    if(req.body.password != userDb.password){
        return res.status(500).json("Incorrect Password");
    }
    //console.log(userDb);

    //3.And then initialise the session based auth. - ( Do npm i express-session connect-mongodb-session)
    console.log(req.session);
    req.session.isAuth = true; //In this line, storing the session in db and sending the session id to client.

    return res.status(200).json('login successfully');
}
catch(err){
    return res.status(500).json(err);
}
});

//Now user is logged in and want to hit some private api.
app.get('/check', (req,res) => {
    console.log(req.session);
    if(req.session.isAuth){
        return res.send("Private data send successfully");
    }
    else{
        return res.send("Session expired..Pls login again");
    }
    
})



app.listen(PORT, () => {
    console.log(`Tumhara Server port: ${PORT} pr chal raha h!!`);
});