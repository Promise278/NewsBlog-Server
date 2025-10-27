const express = require("express")
const PORT = 5000;
const app = express()
const authRoutes = require("./routes/auth.routes")
const authNews = require("./routes/news.routes")

app.use(express.json())

app.get("/", (req, res) => {
    console.log("Welcome to our Page")
    res.send("Welcome to our Page")
})

app.use("/auth", authRoutes)
app.use("/news", authNews)

app.listen(PORT, () => {
    console.log(`running on port ${PORT}`)
})