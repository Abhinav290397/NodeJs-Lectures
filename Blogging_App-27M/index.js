const express = require("express");
require("dotenv").config();
const cli = require("cli-color");

const session = require("express-session");  //npm i express-session
const mongodbSession = require("connect-mongodb-session")(session); //npm i connect-mongodb-session

//file imports
const db = require("./db");
const AuthRouter = require("./Routers/AuthRouter");
const BlogRouter = require("./Routers/BlogRouter");
const isAuth = require("./Middleware/authMiddleware");

//constants
const app = express();
const PORT = process.env.PORT || 8001;
const store = new mongodbSession({
    uri: process.env.MONGO_URI,                 //1st parameter is where is our db present.
    collection: "sessions"                      //2nd para is the collection name.
})

app.get("/",(req,res) => {
    return res.send(`Server is running on ${PORT} Yay!!!`);
});

//middlewares
//->general middlewares
app.use(express.json());
app.use(session({                    //This is also a general middleware but for session based auth.
    secret: process.env.SECRET_KEY, //1st parameter is secret key
    store: store,                  //2nd parameter is store.(store is the instance of mongodb session which kepps the location of our db)(created above)
    resave:false,
    saveUninitialized: false

}));
//->routing middleware
app.use("/auth", AuthRouter); //If 1st endpoint/layer is '/auth' then redirect the request to AuthRouter.
app.use("/blog", isAuth, BlogRouter);

app.listen(PORT, () => {
    console.log(cli.bold.underline(`Server is running on ${PORT} Yay!!!`));
});

//server.js <---> routers <---> controllers <---> Models <---> Schema


