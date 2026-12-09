// let http = require("http");

// let server = http.createServer((req, res) => {
//   console.log("Hello, now we are learning nodejs.");
//   res.end("Okay bhai server chal gaya successfully.");
// });

// server.listen(3000, () => {
//   console.log("Sever is running at http://localhost:3000");
// });

let express = require("express");

let app = express();

app.get("/", (req, res) => {
  res.send("Hello, now we are learning expressjs.");
});

app.get("/user", (req, res) => {
  res.send("There are 20 users data in the database.");
});

app.get("/user/:id", (req, res) => {
  res.send(`User data if user of id ${req.params.id} is fetched successfully.`);
});

app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
