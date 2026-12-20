
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    system: "AEGIS COMMAND",
    version: "1.0.0"
  });
});

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({
      error: "A valid message is required."
    });
  }

  res.json({
    reply: "AEGIS received your message. AI connection pending.",
    system: "AEGIS COMMAND"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AEGIS online on port ${PORT}`);
});
