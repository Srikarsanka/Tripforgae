const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
      {
            name: {
                  type: String,
                  required: true,
            },

            email:
            {
                  required: true,
                  unique: true,
                  lowercase: true,
                  trim: true,
                  type: String,
            },
            phone:
            {
                  type: Number,
                  unique: true,
                  required: true,
            },

            password:
            {
                  type: String,
                  required: true
            }

      }
      ,
      {
            timestamps: true,
      }

)
module.exports = mongoose.model("user", userSchema);