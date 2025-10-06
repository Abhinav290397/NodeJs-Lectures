const jwt = require('jsonwebtoken');  //npm i jsonwebtoken.
const nodemailer = require('nodemailer');

const isEmailValidator = ({str}) => { //search email regex js and refer to stackoverflow website.
    const isEmail =  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(str)
    return isEmail;
};

const userDataValidation = ({name, email, username,password}) => {
    return new Promise((resolve,reject) => {
        if(!name || !email || !username || !password) reject("Missing userData");

        if(typeof(name) !== "string") reject("The given name is not a text");
        if(typeof email !== "string") reject("The given email is not a text");
        if(typeof username !== "string") reject("The given username is not a text");
        if(typeof password !== "string") reject("The given password is not a text");

        if(username.length < 3 || username.length > 50)reject('username length must be b/w 3-50 characters long');

        if(!isEmailValidator({str: email}))reject("Format of email is incorrect");
        
        resolve();
    })
} 
const generateToken = (email) => {
    const token = jwt.sign(email, process.env.SECRET_KEY);
    return token;
}
const sendVerificationMail = (email, token) => { //it takes email(of reciever) and token as args.
    //transporter
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        service: gmail,
        auth: {
            user: "abhinav.me20001@gmail.com",
            password: "ram7754"
        }
    });

    //mailoptions
    const mailOptions = {
        from: "abhinav.me20001@gmail.com",
        to: email,
        subject: "EMail verification for todo app",
        html: `<a href='http://localhost:8000/verify/${token}>Click here</a>`
    }

    transporter.sendMail(mailOptions, function(err, info){
        if(err){
            console.log(err);
        }
        else{
            console.log(`Email has been sent successfull : ${email}` + info.response);
        }
    })
}
module.exports = {userDataValidation, isEmailValidator, generateToken, sendVerificationMail};
 