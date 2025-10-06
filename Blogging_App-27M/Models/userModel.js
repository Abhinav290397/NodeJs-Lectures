//Model have the functions that are interacting with db of user.(We implement this using class.(Its old practice)).

const userSchema = require("../Schemas/userSchema");
const bcrypt = require("bcryptjs");
const ObjectId = require("mongodb").ObjectId;

const User = class{

    constructor({name,email,username,password}){
        this.email = email;
        this.name = name;
        this.username = username;
        this.password = password;
    }
    userRegisteration(){
        return new Promise(async (resolve, reject) => {
            //We have all the data here.
            /*console.log("1",this.name);
            console.log("2",this.email);
            console.log("3",this.username);
            console.log("4",this.password);*/
            //Now we have to store data in db, we need userSchema.We have to use '.save()' method , so for that we have to 1st create object for that.
            //initializing the schema. 
            const hsahedPassword = await bcrypt.hash(this.password, Number(process.env.SALT));
            const user = new userSchema({
                name: this.name, 
                email: this.email, 
                username: this.username, 
                password: hsahedPassword
            });
            try {
                const userDb = await user.save();  //saving inside db.
                resolve(userDb);
            } catch (error) {
                reject(error)
            }
        });
    }

    //to check wheather a person with given email and username exists or not.
    emailAndUsernameAlreadyExists(){
        return new Promise(async(resolve, reject) => {
            try {
                const userDb = await userSchema.findOne({
                    $or: [{email: this.email}, {username: this.username}], //using mongodb operator, either email already exists or username already exists or both are already exists.
                });
                if(userDb && userDb.email === this.email){
                    reject("Email already exists");
                }
                if(userDb && userDb.username === this.username){
                    reject("Username already exists");
                }
                console.log("Riverr",userDb);
                resolve();
            } catch (error) {
                reject(error);
            }
        })
    }

    //to find user with key. key may be email, username, _id
    //key: ObjectId(), "66675a6702efbfbbbd41cf18"
    //key: ram@gmail.com
    //key: ram123
    static findUserWithKey({key}){
        return new Promise( async(resolve,reject) => {
            try {
                const userDb = await userSchema.findOne({ 
                    $or: [ObjectId.isValid(key) ? {_id: key} : {email: key}, {username: key}]  //Here we want to find the user in db on basis of loginId which either may be email or username.
                }).select("+password"); //.select("+password") this thing will also give the password in user object.(Without this password will not come in user object from db,do console.log)
                if(!userDb){ //if not found reject the promise.
                    reject("User not found");
                } 
                resolve(userDb);
            } catch (error) {
                reject(error); 
            }
        });
    }
}
module.exports = User;