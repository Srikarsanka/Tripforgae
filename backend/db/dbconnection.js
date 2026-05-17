const mongoose = require("mongoose");
const connectDB = async () => {
      try {
            const connect = await mongoose.connect(process.env.mongo_url);
            console.log(`MongoDB connected: ${connect.connection.host}`);
      } catch (err) {
            console.log("MongoDB Connection Error:", err);
            process.exit(1);
      }
};

module.exports = connectDB;
