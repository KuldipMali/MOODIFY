const express = require("express");
const cookieParse = require("cookie-parser");
const authRoutes = require("../src/routes/auth.routes");
const cors = require("cors");
const songRoutes = require("../src/routes/song.routes");
const app = express();

app.use(express.json());
app.use(cookieParse());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoutes);

module.exports = app;
