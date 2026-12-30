const express = require("express");
const cookieparser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const path = require("path");
const login = require("./controllers/login.js");
const register = require("./controllers/register.js");

const server = express();
const jwtSecret = process.env.JWT_SECRET;
const loginPage = path.join(__dirname, "Login.html");
const homepage = path.join(__dirname, "Index.html");

if (!jwtSecret) {
    console.error("Set the JWT_SECRET environment variable before starting the server.");
    process.exit(1);
}

server.use(express.json({ limit: "100kb" }));
server.use(express.urlencoded({ extended: true }));
server.use(cookieparser());

server.get("/", (req, res) => {
    res.redirect("/login");
});

server.get("/login", (req, res) => {
    res.sendFile(loginPage);
});

server.post("/login", login);

server.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "Register.html"));
});

server.post("/register", register);

server.get("/home", (req, res) => {
    try {
        jwt.verify(req.cookies.token, jwtSecret);
        res.sendFile(homepage);
    } catch {
        res.redirect("/login");
    }
});

server.listen(process.env.PORT || 3000, () => {
    console.log(`http://localhost:${process.env.PORT || 3000}`);
});
