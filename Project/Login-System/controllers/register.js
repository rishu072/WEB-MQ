const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");

const usersFile = path.join(__dirname, "..", "users.json");

const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).send("Name, email and password are required.");
    }

    if (password.length < 6) {
        return res.status(400).send("Password must be at least 6 characters.");
    }

    const users = JSON.parse(fs.readFileSync(usersFile, "utf8"));
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
        return res.status(409).send("An account with this email already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
        id: users.length + 1,
        name,
        email,
        password: hashedPassword
    };

    users.push(newUser);
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

    res.redirect("/login");
};

module.exports = register;
