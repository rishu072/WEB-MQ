const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { findByEmail, updatePassword } = require("../models/users");

const JWT_SECRET = process.env.JWT_SECRET || "development-only-secret";

async function login(req, res) {
    const email = String(req.body.email || req.body.useremail || "").trim().toLowerCase();
    const password = String(req.body.password || req.body.userpassword || "");

    if (!email || !password) {
        return res.status(400).send("Email and password are required");
    }

    const user = findByEmail(email);
    if (!user) {
        return res.status(401).send("Invalid email or password");
    }

    let valid = false;
    if (typeof user.password === "string" && user.password.startsWith("$2")) {
        valid = await bcrypt.compare(password, user.password);
    } else {
        valid = password === user.password;
        if (valid) {
            updatePassword(user.email, await bcrypt.hash(password, 10));
        }
    }

    if (!valid) {
        return res.status(401).send("Invalid email or password");
    }

    const token = jwt.sign(
        { id: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.cookie("jwttoken", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000
    });

    return res.redirect("/home");
}

function requireAuth(req, res, next) {
    const token = req.cookies && req.cookies.jwttoken;
    if (!token) {
        return res.redirect("/login");
    }

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        return next();
    } catch (error) {
        res.clearCookie("jwttoken");
        return res.redirect("/login");
    }
}

module.exports = { login, requireAuth };