const express = require("express");
const app = express();
const port = 8080;
const path = require("path")

app.use(express.urlencoded({extended:true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "views")));

let posts = [
    {
        username : "rakesh",
        content : "I love coding"
    },
    {
        username : "didi",
        content : "Meri didi bahot achhi hai"
    },
    {
        username : "uncle",
        content : "good man"
    },
]

app.get("/posts", (req, res) =>{
    res.render("index.ejs", {posts});
});

app.listen(port, () => {
    console.log("listening the port : 8080");
    
});
