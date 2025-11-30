const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api", require("./routes/auth.routes"));

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("MongoDB conectado");
  app.listen(process.env.PORT, () => console.log("Servidor en puerto", process.env.PORT));
});
