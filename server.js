const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Hello from Express on Vercel!" });
});

app.post("/greet", (req, res) => {
  const { name } = req.body;
  res.json({ message: `Hello, ${name}!` });
});

// ✅ Export the app for Vercel
module.exports = app;
