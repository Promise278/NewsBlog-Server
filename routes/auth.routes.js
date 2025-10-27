const express = require("express")
const { register, login } = require("../controllers/auth.controller")
const router = express.Router()

router.post("/userregister", register)
router.post("/userlogin", login)

module.exports = router