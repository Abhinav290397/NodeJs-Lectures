//1.Do npm i init. Press Enter,Enter,Enter....
//2.Do npm i express. (To install node modules)

//*3 Do npm i nodemon -> This will automatically restart the server when we made some changes in the server.

console.log("Hiiiii");

const express = require('express'); //Here we bring the express fron node modules.

const app = express();  //calling the express fn which will create application.

//API-1
app.get('/', (req,res) => {  //here we called a particular endpont.
    console.log("This is home route"); //Here we have to write the logic.
    return res.send("Your server is running"); //Here we send the response to the client site.
});

//API-2
app.get("/home", (req,res) => {
    console.log(req);
    return res.send("Youe API is working,Rangerover"); 
})

//API having query (query have key-value pair). (Passing a query is an optional parameter)
//  /api?key=val
app.get("/api",(req, res) => {
    console.log(res.query);
    return res.send("Query recieved hui...!!!")
})

//API having multiple queries. (We can pass multiple queries in an api).
//  /api?key1=val1&key2=val2&key3=val3   (key1=val1&key2=val2&key3=val3 -> These r multiple queries)
app.get("/api",(req,res) => {
    console.log(req.query);
    const key1 = req.query.key1;
    const key2 = req.query.key2;
    const key3 = req.query.key3;
    console.log(key1, key2, key3);
    return res.send("Query mil gai hai...");
});

//API having query which have single key but multiple values.
// /api?key=val1,val2
app.get("/api",(req,res) => {
    console.log(req.query);
    console.log(req.query.Key.split(","));
    return res.send("Query mil gai hai...!!??");
});

app.listen(8000, () => {           //Here we make server behave as a listener.
    console.log("How are you!!");
})