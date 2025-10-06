/*Today's Topic -  
1.Create http Server.
2.Create all FS module functions - read, create, write, append, delete, rename. //It is basically used to read the files present in server side from the client site.
3.Stream Reading.
4.How to upload a file from client.
*/

console.log("Hii from Server");


//implementing http server.
const http = require("http");    //In previous lectures we create the server using express.(formidable in only for http)

//Now implementing fs module.
const fs = require("fs");

const formidable = require('formidable');  //npm i formidable.
 
//const app = express();   //We had write this while using express server(in previous lectures).
const server = http.createServer();  //(We have to write this while using http server) It is creating instance of node js server and keep listening our request.
const PORT = 8000;

//Just like app.get('/login, (req,res) => {}) and app.post('/login, (req,res) => {}) in express server, But there is server.on("request", (req,res) => {}) in http server.
/*server.on("request", (req,res) => {
    const data = "This is a data for fs-module";
    console.log(req.method," ", req.url);

    if(req.method === 'GET' && req.url === '/'){
        return res.end("Home api is working");
    }
    //write fn in fs-module. -> It write a text in a file.
    else if(req.method === 'GET' && req.url === "/writefile"){
        fs.writeFile('demo.txt', data, (err) => {  //If the file does not exist then it will create the file also and then write it.
            if(err) throw err; 
            return res.end("Write the file succefully.Yay!")
        })
    }

    //append fn in fs-module. (It add the text in pre-existing text).
    else if(req.method === "GET" && req.url === "/appendfile"){
        fs.appendFile('demo.txt', data, (err) => {
            if(err)throw err;
            return res.end("Appended Successfully..Yay!!"); 
        })
    }

    //read fn in fs-module. (It reads the text from the file).
    else if(req.method === "GET" && req.url === "/readfile"){
        fs.readFile("test.html", (err,data) => {  //Here we read the test.html file.(we can read any file either html or txt).
            if(err)throw err;
            console.log(data);
            return res.end(data); 
        })
    }

    //delete fn in fs-module. (It deletes  the file).
    else if(req.method === "GET" && req.url === "/deletefile"){
        fs.unlink("demo.txt", (err) => {
            if(err)throw err;
            return res.end("Delete successfully...Yay")
        })
    }

    //rename fn in fs-module. (It rename  the file)
    else if(req.method === "GET" && req.url === "/renamefile"){
        fs.rename("demo.txt", "newDemo.txt", (error) => {
            if(error)throw error;
            return res.end("Renamed your file...ok!!");
        });
    }

    //How to read a very large file. We have to use stream.(This will create a pipeline, it transfer a char at a moment not like read method -
    //- which will transfer whole text, stream is effective for large chunk of data).
    else if(req.method === "GET" && req.url === "/streamfile"){
        const readStream = fs.createReadStream("demo.txt");

        //here we reading and sending the character to client side.
        readStream.on("data", (char) => {
            res.end(char);
        });

        //When the reading from file ends, we have to stop execution and send back the final response.
        readStream.on("end", () => {
            return res.end();
        });
    }
    else{
        return res.end(`API not found ${req.url}`);    //Here we have write res.end (for http server),
    }
});
*/

//How to upload a file on server side.
server.on("request", (req, res) => {
    if(req.method === "POST" && req.url === "/file-upload"){  //POST method here becoz client side will send the file to a temporary location , then we upload it.

        const form = new formidable.IncomingForm(); //we are getting data in form format.
        form.parse(req, (err, fields, files) => {  
            if(err)throw err;
            console.log(fields);
            console.log(files);     //files is an object.

            const oldPath = files.fileToUpload[0].filepath;
            const newPath = __dirname + "/uploads/" + files.fileToUpload[0].originalFilename;

            console.log(oldPath);
            console.log(newPath);

            fs.rename(oldPath, newPath, (err) => {
                if(err)throw err;
                return res.end("File uploaded successfully...............!!!!!!!!!!!")
            })
        });
    }
    else{
        fs.readFile("test1.html", (err, data) => {
            if(err)throw err;
            return res.end(data);
        });
    }
});

server.listen(PORT, () => {
    console.log(`http server is running on ${PORT}`);
});


//Try to implement above with express server.
