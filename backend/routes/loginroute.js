const express = require("express")
const router = express.Router()
const { Login } = require("../controller/login")
router.route("/auth/login").post(Login)
module.exports = router