var http = require("http");
//Import Employee Module
const employee = require("./Employee");
console.log("Lab 03 -  NodeJs");

//All routes implemented successfully

//Define Server Port
const port = process.env.PORT || 8081

//Create Web Server using CORE API
const server = http.createServer((req, res) => {
    if (req.method !== 'GET') {
        res.end(`{"error": "${http.STATUS_CODES[405]}"}`)
    } else {
        if (req.url === '/') {
            res.writeHead(200, {'Content-Type': 'text/html'});
            res.end('<h1>Welcome to Lab Exercise 03</h1>');
        } else if (req.url === '/employee') {
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(employee.getAllEmployees()));
        } else if (req.url === '/employee/names') {
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(employee.getEmployeeNames()));
        } else if (req.url === '/employee/totalsalary') {
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({ "total_salary": employee.getTotalSalary() }));
        } else {
            res.end(`{"error": "${http.STATUS_CODES[404]}"}`);
        }
    }
})

server.listen(port, () => {
    console.log(`Server listening on port ${port}`);
})