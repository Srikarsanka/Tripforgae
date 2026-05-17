const jwt = require("jsonwebtoken")
const user = require("../model/user")
const authMiddleware = async (req, res, next) => {
      try {
            const token = req.cookies.token
            if (!token) {
                  return res.status(401).json({ message: "Unauthorized" })
            }
            const decoded = jwt.verify(token, process.env.jwt_scretkey)
            const findUser = await user.findById(decoded._id)
            if (!findUser) {
                  return res.status(401).json({ message: "Unauthorized" })
            }
            req.user = findUser
            next()
      }
      catch (err) {
            return res.status(401).json({ message: "Unauthorized: Invalid or expired token" })
      }
}
module.exports = authMiddleware