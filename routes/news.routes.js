const express = require("express")
const { seeallBlog, seesinglepost, deletepost, addposts, addCategory, commentpost } = require("../controllers/news.controller")
const { authMiddleware } = require("../middleware/auth.middleware")
const router = express.Router()

router.get("/seeblog", seeallBlog)
router.get("/singleblog/:id", authMiddleware, seesinglepost)
router.delete("/deletepost/:id", authMiddleware, deletepost)
router.post("/addpost", authMiddleware, addposts)
router.post("/addcategory", authMiddleware, addCategory)
router.post("/comments", authMiddleware, commentpost)

module.exports = router