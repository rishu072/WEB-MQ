const express = require("express");
const path = require("path");
const { login, requireAuth } = require("../controllers/Login");
const { register } = require("../controllers/postregister");

const router = express.Router();

function sendPage(fileName, res) {
    res.sendFile(path.join(__dirname, "..", fileName));
}

router.get("/register", (req, res) => sendPage("register.html", res));
router.post("/register", register);
router.get("/login", (req, res) => sendPage("login.html", res));
router.post("/login", login);
router.post("/courseEnrollment", login);
router.get("/home", requireAuth, (req, res) => sendPage("home.html", res));
router.get("/courses", requireAuth, (req, res) => sendPage("course.html", res));
router.get("/getallcourses", (req, res) => sendPage("data.json", res));
router.get("/getallmembers", (req, res) => sendPage("instructor.json", res));

router.post("/logout", (req, res) => {
    res.clearCookie("jwttoken");
    res.redirect("/login");
});

module.exports = router;
