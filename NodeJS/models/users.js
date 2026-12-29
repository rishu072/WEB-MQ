const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "..", "user.json");

function readUsers() {
    const users = JSON.parse(fs.readFileSync(usersFile, "utf-8"));
    return Array.isArray(users) ? users : [];
}

function writeUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf-8");
}

function findByEmail(email) {
    const normalizedEmail = String(email).trim().toLowerCase();
    return readUsers().find(
        (user) => String(user.email || "").trim().toLowerCase() === normalizedEmail
    );
}

function createUser(user) {
    const users = readUsers();
    const newUser = { id: users.length + 1, ...user };
    users.push(newUser);
    writeUsers(users);
    return newUser;
}

function updatePassword(email, password) {
    const users = readUsers();
    const user = users.find(
        (item) => String(item.email).trim().toLowerCase() === String(email).trim().toLowerCase()
    );
    if (!user) {
        return false;
    }
    user.password = password;
    writeUsers(users);
    return true;
}

module.exports = { readUsers, findByEmail, createUser, updatePassword };
