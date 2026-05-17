const user = require("../model/user");
const bcrypt = require("bcryptjs")

const register = async (req, res) => {
      try {
            const { name, email, phone, password } = req.body;
            if (!name || !email || !phone || !password) {
                  return res.status(400).json({ message: "All fields are required" });
            }
            const findUser = await user.findOne({ email });
            if (findUser) {
                  return res.status(401).json({ message: "user already exists" })
            }
            const hashPassword = await bcrypt.hash(password, 10);
            const newUser = await user.create({ name, email, phone, password: hashPassword });
            
            return res.status(200).json({ message: "user registered successfully" })
      }
      catch (err) {
            return res.status(500).json({ message: "Internal Server Error" })
      }
}
module.exports = { register }