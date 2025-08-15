const express = require("express");
const app = express();
const aiRoute = require("./routes/ai.routes")

app.use(express.json());

app.get("/", (req,res)=>{
    res.send("Hello");
})

app.use("/ai", aiRoute)

module.exports = app;