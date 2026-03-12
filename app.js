const express = require("express")
const app = express()

app.get("/", (req, res) => {
    res.send("Full Stack Deployment using Jenkins and EC2")
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})