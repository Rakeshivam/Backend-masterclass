const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.get("/register", (req, resp) => {
    let {user, password} = req.query;
    resp.send(`standard GET response.welcome${user}!`);
});



app.post("/register", (req, resp) => {
    resp.send("standard POSt response");
    console.log(req.body);
    
});

app.listen(port, () => {
    console.log(`listening to ${port}`);
    
});