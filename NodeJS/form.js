const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth");

const app = express();

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(authRoutes);

app.get("/", (req, res) => res.redirect("/login"));

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});

// const server = http.createServer((req,res)=>{
//     console.log(req.url)

//     if(req.url == "/home"){

//     res.end(homepage)

//     }else if(req.url=='/courses'){
//         res.end(coursespage)
//     }else if(req.url =='/getallcourses'){
//         res.end(allcourses)
//     }

// })

// server.listen(5000,()=>{
//     console.log("server sun raha hai")
// })