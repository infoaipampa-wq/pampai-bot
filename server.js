import express from "express";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
app.use(express.json());

app.post("/webhook", async (req, res) => {
  console.log(req.body);

  const text = req.body.messages?.[0]?.text?.body;
  const from = req.body.messages?.[0]?.from;

  if (text) {
    await axios.post(
      `https://gate.whapi.cloud/messages/text/${from}`,
      { text: "Hola! Soy tu bot automático 😊" },
      {
        headers: { Authorization: `Bearer ${process.env.WHAPI_TOKEN}` }
      }
    );
  }

  res.sendStatus(200);
});

app.listen(3000, () => console.log("BOT RUNNING"));
app.post("/webhook", async (req, res) => {
  console.log("Incoming webhook:", req.body);
  res.sendStatus(200);
});
