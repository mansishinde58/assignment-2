const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.post("/register", (req, res) => {

    console.log("User Data Received:");
    console.log(req.body);

    res.send("Registration Successful");

});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});