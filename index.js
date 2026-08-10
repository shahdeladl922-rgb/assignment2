
//Part 1: Node.js Core Modules

// one----------------------------------
// function getFilePath() {
//     console.log({
//        File:__filename,
//         Dir:__dirname
//     });

// };
// getFilePath();

// two---------------------------------
// const path = require("node:path");
// function getFile(filepath){
// return path.basename(filepath)
// };
// console.log(getFile("/user/files/report.pdf"));

//three---------------------------------

// const path = require("node:path");
// function buildPath(){
//   let filePath = {
//         dir:"/folder", name:"app", ext:".js"
//     };

//     return path.join(filePath.dir,filePath.name+filePath.ext);
// };
// console.log(buildPath());


//four---------------------------------
// const path = require("node:path");
// function getext(filePath) {
//     return path.extname(filePath);
// };
// console.log(getext("/docs/readme.md"));


//five---------------------------------
// const path = require("node:path");
// function parseFile(file) {
//    const parse = path.parse(file);
//    console.log(parse);
   
//    return {
//     Name:parse.name,
//     Ext:parse.ext
//    }
// }
// console.log(parseFile("/home/app/main.js"));

// six---------------------------------

// const path =require("node:path");
// function checkPath(filePath) {
//     return path.isAbsolute(filePath);
// }
// console.log(checkPath("/home/user/file.txt"));


// seven---------------------------------

// const path = require("node:path");
// function joinSegment(...params) {
//     return path.join(...params);
// }
// console.log(joinSegment("src", "components", "App.js"));


// 8 ---------------------------------

// const path = require("node:path");
// function resolvePath(file) {
//     return path.resolve(file);
// }
// console.log(resolvePath("./index.js"));



// 9 ---------------------------------

// const path = require("node:path");
// function joinPaths(Path1,path2){
// return path.join(Path1,path2);
// };
// console.log(joinPaths('/folder1','folder2/file.txt'));



// 10 ---------------------------------
// const fs = require("node:fs");
// function deletePath(file) {
//     fs.unlink(file,(err)=>{
// if (err) {
//     console.log(err);
//     return
// }
// console.log("the file is deleted");

//     })
// };
// deletePath("./file.txt");


// 11 ---------------------------------

// const fs = require("node:fs");
// function createFolder(folder){
//     fs.mkdirSync(folder);
//     console.log("success");  
// }
// createFolder("./auth");



// 12 ---------------------------------

// const EventEmitter = require('node:events');
// const event = new EventEmitter();
// event.on("s",()=>{
//     console.log("Welcome event triggered!"); 
// })
// event.emit("s");



// 13 ---------------------------------
// const EventEmitter = require('node:events');
// const event = new EventEmitter();
// event.on("login",(name)=>{
//     console.log(`user logged in : ${name}`); 
// });
// event.emit("login","Ahmed");


// 14 ---------------------------------
// const fs = require("node:fs");
// function readFile(filePath){
//    console.log( fs.readFileSync(filePath,'utf-8'));
// };
//  readFile("./notes.txt");



// 15 ---------------------------------
// const fs = require("node:fs");
// function writeFile(path,con) {
//     fs.writeFile(path,con,(err)=>{

// if (err) {
//     console.log(err);
//     return;
// }
//     })
// };

// writeFile("./async.txt","Async save");



// 16 ---------------------------------

// const fs = require("fs");
// function checkIsExist(filePath) {
//     return fs.existsSync(filePath);
// }
// console.log(checkIsExist("./notes.txt"));

// 17 ---------------------------------
// const os = require("node:os");
// function getOSInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// };

// console.log(getOSInfo());


// 18 ---------------------------------

// const fs = require("node:fs");
// function readFileInChunks(filePath) {
//     const readableStream = fs.createReadStream(filePath);
//     readableStream.on("data", (chunk) => {
//         console.log(chunk);
//     });
// };
// readFileInChunks("./big.txt");


// 19 ---------------------------------

// const fs = require("node:fs");
// function copyFileStream(source, destination) {
//     const readableStream = fs.createReadStream(source);
//     const writableStream = fs.createWriteStream(destination);

//     readableStream.on("data", (chunk) => {
//         writableStream.write(chunk);
//     });

//     readableStream.on("end", () => {
//         writableStream.end();

//         console.log("File copied using streams");
//     });
// }
// copyFileStream("./source.txt", "./dest.txt");


// 20 ---------------------------------

// const fs = require("node:fs");
// const zlib = require("zlib");
// const { pipeline } = require("stream");

// function compressFile(source, destination) {
//     const readableStream = fs.createReadStream(source);
//     const writableStream = fs.createWriteStream(destination);
//     const gzip = zlib.createGzip();

//     pipeline(readableStream,gzip,writableStream,(err) => {
//             if (err) {
//                 console.log(err);
//                 return;
//             }

//             console.log("File compressed successfully");
//         }
//     );
// };

// compressFile("./data.txt", "./data.txt.gz");



//Part2: Simple CRUD Operations Using HTTP


// link postman == > https://shahdeladl922-1282553.postman.co/workspace/b18eeae0-5559-4700-84a6-6058f8a48cbb/collection/51208214-3b8166ef-a5a0-4e27-b0e3-6083dfa9acf1?action=share&source=copy-link&creator=51208214

const http = require("node:http");
const { resolve } = require("node:path");
const { writeFileSync, readFileSync } = require("node:fs");

const server = http.createServer((req, res, next) => {

    // condition  ----------------------------------------------- GET 
    if (req.method == "GET" && req.url == "/") {
        res.write(JSON.stringify({ massege: "welcome" }));
        return res.end();
    }

    // condition one ----------------------------------------------- GET / 
    else if (req.method == "GET" && req.url == "/user") {

        const users = JSON.parse(readFileSync(resolve("./users.json"), "utf-8"))
        res.write(JSON.stringify({ massege: "done", users }));
        return res.end();
    }

    // condition two ----------------------------------------------- GET / id


    else if (req.method == "GET" &&req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);

        const users = JSON.parse(readFileSync(resolve("./users.json"), "utf-8"));

        const user = users.find((user) => {
            return user.id == id;
        });

        if (!user) {
            res.write(JSON.stringify({message: "user ID not found"}));
            return res.end();
        }

        res.write(JSON.stringify({ message: "user found successfully",user}));

        return res.end();
    }

    // condition three ----------------------------------------------- POST / URL


    else if (req.method == "POST" && req.url == "/user") {

        let parseData;
        req.on("data", (chunk) => {
            parseData = JSON.parse(chunk);
        })

        req.on("end", () => {

            const users = JSON.parse(readFileSync(resolve("./users.json"), "utf-8"));

            const emailExist = users.find((user) => {
                return user.id == parseData.id;
            });

            if (emailExist) {
                res.write(JSON.stringify({ massege: "Email already exist" }));
                return res.end();
            }

            users.push(parseData);
            writeFileSync(resolve("./users.json"), JSON.stringify(users));
            res.write(JSON.stringify({ massege: "user added sussessfully", users }));
            return res.end();
        });

    }



    // condition four ----------------------------------------------- PATCH / URL
    else if (req.method == "PATCH" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);

        let parseData;
        req.on("data", (chunk) => {
            parseData = JSON.parse(chunk);
        });

        req.on("end", () => {

            const users = JSON.parse(readFileSync(resolve("./users.json"), "utf-8"));

            const user = users.find((user) => {
                return user.id == id;
            });

            if (!user) {
                res.write(JSON.stringify({message: "user not found"}));
                return res.end();
            }

            user.name = parseData.name || user.name;
            user.age = parseData.age || user.age;
            user.email = parseData.email || user.email;

            writeFileSync( resolve("./users.json"),JSON.stringify(users));

            res.write(JSON.stringify({message: "user update successfully", user }));
            return res.end();
        });
    }




    // condition five ----------------------------------------------- DELETE / URL
    else if (req.method == "DELETE" && req.url.startsWith("/user/")) {
        const id = Number(req.url.split("/")[2]);

        let parseData;

        req.on("data", (chunk) => {
            parseData = JSON.parse(chunk);
        })

        req.on("end", () => {
            const users = JSON.parse(readFileSync(resolve("./users.json"), "utf-8"));
            const index = users.findIndex((user) => {
                return user.id == id;
            });

            if (index == -1) {
                res.write(JSON.stringify({ massege: "user ID not found" }));
                return res.end();
            }

            users.splice(index, 1);
            writeFileSync( resolve("./users.json"), JSON.stringify(users));
            res.write(JSON.stringify({ massege: "user delete successfully" }));
            return res.end();
        });

    };


});



server.listen(3001, () => {
    console.log("server is running on port 3001");
});