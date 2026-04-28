// http
const http = require("http");

// create http server
const server = http.createServer((req, res) => {
    console.log(req.url, req.method);
    // res.end("Hello world");
    const url = req.url;
    switch(url) {
        case "/": {
            res.end("<h1>Home Page</h1>");
            break;  
        }
        case "/users": {
            res.end("<h1>Users List</h1>");
        }
    }
});

server.listen(8080, () => {
    console.log(`server is up and running at http://localhost:8080`);
    console.log("press ctrl + c to close server");
});