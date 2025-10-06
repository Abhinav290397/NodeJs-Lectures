//steps-
//1. Do "npm init -y" which generates package.json file that contains the meta-data of our project.
//2.Do "npm i express" which generates package-lock.json file.
//3.Do "npm i nodemon" -> nodemon is a tool that helps develop Node.js based applications by automatically restarting the node application when file changes in the directory are detected.
console.log("Hii from Server");

const express = require('express');

const app = express();
const PORT = 8000;

app.use(express.urlencoded({extended: true})); //This is used when we get data  from Form in form of url-encode.
// app.use(express.json());  //It is used when we get data from axios,fetch,postman.

app.get("/", (req,res) => {                   //This is the API.
    console.log("Tommy");
    return res.send("Server is running..........!!");
});
app.get("/home", (req,res) => {
    //return res.send("Ye Home route h..!!"); //It is the way sending the response.
    
    //return res.status(200).json("Our Home route is working! Good  hhjgfghjk..!!"); //This is the another way of sending the response.

    return res.send({  //It is another way to send response, but it is browser-level.
        status: 201,
        message: " Workingggggggg",
    })
});

//Dynamic params (dynamic parameters in API)-

//eg.1- /api/user/:name
app.get('/api/user/:name', (req,res) => {  //This /:name is dynamic in nature(can be anything)
    console.log(req.params);
    return res.send("Our Dynamic API is working. Yay!!");
});

//eg.2- /api/:id/user
app.get('/api/:id/user', (req,res) => {  //This /:id is dynamic in nature(can be anything)
    console.log(req.params);
    return res.send("Our Dynamic API - 2 is also working. Yay!!");
});

//eg.3- /api/:id1/:id2/user   //Not used.
app.get('/api/:id1/:id2/user', (req,res) => {  //This /:id is dynamic in nature(can be anything)
    console.log(req.params);
    return res.send("Our Dynamic API - 3 is also working. Yay...........!!");
});

//Example- Form Submission using api.  (We can make an api call while submitting the form using action and method attributes.)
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
app.post('/form_submit', (req,res) => {  //This api will be callled when we submitted the above form.
    console.log(req.body); //It will print the data using which we make a request.
    return res.send("Form Submitted successfully ...good work");
})



app.listen(PORT, () => {
    console.log(`Tumhara Server port: ${PORT} pr chal raha h!!`);
});

//axios, fetch, postman sends the data in JSON format.