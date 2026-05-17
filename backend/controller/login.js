const user = require("../model/user");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
// const cookie = require("cookie-parser")

const Login = async (req, res) => {
      try {
            const { email, password } = req.body;
            if (!email || !password) {
                  return res.status(400).json({ message: "All fields are required" });
            }
            const findUser = await user.findOne({ email });
            if (!findUser) {
                  return res.status(401).json({ message: "user not found" })
            }
            const pass = await bcrypt.compare(password, findUser.password)
            if (!pass) {
                  return res.status(401).json({ message: "Invalid Credentials" })
            }

            const token = jwt.sign({ _id: findUser._id }, process.env.jwt_scretkey, { expiresIn: "1d" })
            res.cookie("token", token, { httpOnly: true, maxAge: 1 * 24 * 60 * 60 * 1000 })

            return res.status(200).json({ message: "Login successfull" })


      }
      catch (err) {
            return res.status(500).json({ message: "Internal Server Error" })
      }
}
module.exports = { Login }
