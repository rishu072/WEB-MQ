const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const usersFile = path.join(__dirname, "..", "users.json");

const login = async (req, res) => {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).send("Email and password are required.");
    }

    const users = JSON.parse(fs.readFileSync(usersFile, "utf8"));
    const user = users.find((savedUser) => savedUser.email === email);

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).send("Wrong email or password.");
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 1000
    });
    res.redirect("/home");
};

module.exports = login;
