const express = require("express");
const app = express();
const dotenv = require("dotenv");
const cokkieparser = require("cookie-parser");
const connectDB = require("./db/dbconnection");
const cors = require("cors");

dotenv.config();

const PORT = process.env.PORT || 3000;

app.use(cors({ origin: 'http://localhost:4200', credentials: true }));
app.use(express.json());
app.use(cokkieparser());

// apis
const regisroute = require("./routes/regisroute");
app.use("/api", regisroute);
const loginroute = require("./routes/loginroute");
app.use("/api", loginroute);

// Connect to database first, then start the server
connectDB().then(() => {
      app.listen(PORT, () => {
            console.log(`Server running successfully on port http://localhost:${PORT}`);
      });
});