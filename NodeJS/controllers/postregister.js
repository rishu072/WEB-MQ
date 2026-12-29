const bcrypt = require("bcrypt");
const { findByEmail, createUser } = require("../models/users");

async function register(req, res) {
    const name = String(req.body.username || req.body.name || "").trim();
    const email = String(req.body.useremail || req.body.email || "").trim().toLowerCase();
    const password = String(req.body.userpassword || req.body.password || "");

    if (!name || !email || !password) {
        return res.status(400).send("Name, email, and password are required");
    }

    if (password.length < 8) {
        return res.status(400).send("Password must be at least 8 characters");
    }

    if (findByEmail(email)) {
        return res.status(409).send("You are already registered");
    }

    const hash = await bcrypt.hash(password, 10);
    createUser({ name, email, password: hash });

    return res.redirect("/login");
}

module.exports = { register };
