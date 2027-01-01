require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");


const app = express();
app.use(cors({
  origin: process.env.Frontend_URL,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));


app.use(express.json());

mongoose.connect(process.env.MONGO_URI,{})
  .then(() => console.log("MongoDb Connected"))
  .catch((err) => console.log(err));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/product", require("./routes/product"));
app.use("/api/services", require("./routes/services"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
const PORT = 5000;
app.listen(PORT, () => console.log(`server running on port ${PORT}`));

