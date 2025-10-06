//1.Do npm i init. Press Enter,Enter,Enter....
//2.Do npm i express. (To install node modules)

console.log("Hiiiii");

const express = require('express'); //Here we bring the express fron node modules.

const app = express();  //calling the express fn which will create application.
 
app.get('/', (req,res) => {  //here we called a particular endpont
    console.log("This is home route"); //Here we have to write the logic.
    return res.send("Your server is running"); //Here we send the response to the client site.
});

app.listen(8000, () => {           //Here we make server behave as a listener.
    console.log("How are you!!");
})