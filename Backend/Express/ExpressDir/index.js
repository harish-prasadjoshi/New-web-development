const express = require("express");
const app = express();


let port = 3000;

app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
});

app.get("/", (req, res) => {
    res.send("hello, i am root");
});


app.get("/:username/:id", (req, res) => {
    let {username, id} = req.params;
    let htmlStr = `<h1>welcome to the page of @${username}!</h1>`;
});

app.get("/search", (req, res) => {
    let {q} = req.query;
    if (!q) {
        res.send("<h1>nothing searched</h1>");
    }
    res.send(`<h1> search results  for query: ${q}</h1>`);
});










// app.get("/apple", (req, res) => {
//     res.send("you contacted apple path");
// });




// app.get("/banana", (req, res) => {
//     res.send("you contacted banana path");
// });

// app.get("/{*splat}", (req, res) => {
//     res.send("this path does not exist");
// });

// app.post("/", (req, res) => {
//     res.send("you sent a post request to root");
// });

// // app.use((req, res) => {
// //     // console.log(req);
// //     console.log("request received");
// //     res.send("this is a basic response");
// // });


