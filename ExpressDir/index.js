const express = require("express");
const app = express();

let port = 8080;

app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
});

app.get("/",(req,res) =>{
    res.send("hello i am root");
});

app.get("/:username/:id/", (req, res) =>{
    console.log(req.params);
    res.send("hello, i  am root");
});


// app.post("/apple",(req,res) =>{
//     console.log("you contacted apple path");
// });


// app.use((req, res )=> {
//     console.log("request received");
//     res.send("this is a baci response")//server ko request send kar raha hai
//     let code = "<h1>Fruits</h1> <ul><li>apple</li><li>orange</li>"
//     res.send(code);
// });