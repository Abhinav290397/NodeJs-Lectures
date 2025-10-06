//This file contains controllers for authorization.

const bcrypt = require("bcryptjs");  //npm i bcryptjs

const User = require("../Models/userModel.js"); //importing User class.
const {userDataValidation} = require("../Utils/authUtils.js");

//register the user
const registerController = async(req,res) => { //there is always comes a json object in request. eg. req.body = {"name": "abhinav","email": "abhinav@gmail.com","username": "abh","password": "123456" }
    console.log("Air",req.body);
    const {name, email, username, password} = req.body;
    //data validation
    try{
        await userDataValidation({name,email,username,password}); //passing the incoming user-info to this fn. for basic validation,passing as object
    } 
    catch(err){
        console.log(err);
        return res.send({
            status: 400,
            message: "user data is invalid",
            err: err,
        });
    }
    //username and email already exists.

    //store data in db
    const userObj = new User({name, email, username, password}); //We have to call the userRegisteration method of User class present in userModel.js, so 1st we have to create object for that class & then call the method.
    try {
        await userObj.emailAndUsernameAlreadyExists();

    } catch (error) {
        return res.send({
            status:400,
            message: "User already exists",
            error: error
        });
    }
    try {
        const userDb = await userObj.userRegisteration();  //creating user inside the db,
        console.log(userDb );
        return res.send({
            status: 201,
            message: "User register successfully.",
            data: userDb,
        })
    } catch (error) {
        return res.send({
            status:500,
            message: "Internal server error",
            error: error
        });
    }

    return res.send("Register controller works fine");
};

//user login
const loginController = async(req,res) => {
    const {loginId, password} = req.body; //loginId can be email or username
    if(!loginId || !password){
        return res.send({
            status:400,
            message: "User credentials is missing",
        });
    }
    //find the user with loginId
    try {
        const userDb = await User.findUserWithKey({key: loginId});
        console.log("Airbus",userDb);

        //compare the password (using bcryptjs)
        console.log(userDb.password, password);
        const isMatch = await bcrypt.compare(password, userDb.password); 
        console.log(isMatch);
        if(!isMatch){
            return res.send({
                status: 400,
                message: "Incorrect password",
            })
        }

        //session based auth. (for session 1st we have to add the middlewares in index.js)
        console.log(req.session);
          //initializing the session, it will get stored in db and cookie willbe send to client side.
        req.session.isAuth = true;
        req.session.user = {
            user_id: userDb._id,
            email: userDb.email,
            username: userDb.username,
        }

        return res.send({
            status:200,
            message: "login successfull",
        });

    } catch (error) {
        return res.send({
            status: 500,
            message: "Internal Server error",
            error: error
        });
    } 
};

//user logout
const logoutController = (req, res) => {
    console.log(req.session);
    req.session.destroy((err) => {  //It will delete the session from db ans reset it.
        if(err){
            return res.send({
                status: 500,
                message: "Logout unsuccessfull",
            });
        }
        return res.send({
            status: 200,
            message: "Logout successfully"
        });
    })
}

//user logout from all devices.
const logoutFromAllDevicesController = async(req, res) => {
    //go to db and delete all the sessions related to the given user.(There are multiple sessions of a single user if he login from various browsers,postman etc).
    console.log("blackBird", req.session);
    
    //we have to find the various sessions of one user on basis of either email or username.
    const username = req.session.user.username;

    //create a session schema.
    const sessionSchema = new mongoose.Schema({_id: String}, {strict: false}); // {strict: false} means we can add any no. of fields/attributes inside the session's cookies in runtime. 
    //convert that session schema into session model.
    const sessionModel = mongoose.model("session", sessionSchema);
    //delete all the sessions.
    try {
        const deleteDb = await sessionModel.deleteMany({"session.user.username": username}); //deleting multiple/all entries of a session
        console.log("Deleted Yay!!",deleteDb);
        return res.send({
            status: 200,
            message: "Logout from all device is successfull"
        })
    } catch (error) {
        return res.send({
            status: 500,
            message: "internal server error",
            error:error
        })
    }
}


module.exports = {registerController, loginController, logoutController, logoutFromAllDevicesController};
 