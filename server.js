const express = require('express')

const app = express()

app.get("/",(req, res) => {
    res.send("Hello World")
})
app.get("/about",(req,res) => {
    res.send("About pages")
})
app.get("/contact", (req,res) => {
    res.send("contact ")
})

app.listen(4000)