const express = require("express");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const app = express();
const port = process.env.PORT || 3000;
const jwtSecret = process.env.JWT_SECRET;
const usersFile = path.join(__dirname, "..", "..", "NodeJS", "users.json");
const loginPage = path.join(__dirname, "Login.html");
const homePage = path.join(__dirname, "Index.html");

if (!jwtSecret) {
    console.error("Set the JWT_SECRET environment variable before starting the server.");
    process.exit(1);
}

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

const cookieOptions = {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 1000
};

app.get("/", (req, res) => {
    res.sendFile(loginPage);
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).send("Email and password are required.");
    }

    const users = JSON.parse(fs.readFileSync(usersFile, "utf8"));
    const user = users.find((savedUser) => savedUser.email === email);
    const passwordMatches = user && await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
        return res.status(401).send("Invalid email or password.");
    }

    const token = jwt.sign({ userId: user.id }, jwtSecret, { expiresIn: "1h" });
    res.cookie("token", token, cookieOptions);
    res.redirect("/home");
});

app.get("/home", (req, res) => {
    try {
        jwt.verify(req.cookies.token, jwtSecret);
        res.sendFile(homePage);
    } catch {
        res.clearCookie("token", cookieOptions);
        res.redirect("/");
    }
});

app.listen(port, () => {
    console.log(`Login server running at http://localhost:${port}`);
});