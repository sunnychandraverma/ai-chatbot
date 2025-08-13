import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import "dotenv/config";
import { CohereClient } from "cohere-ai";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await cohere.chat({
      model: "command-r-plus",
      message: message,
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error communicating with Cohere");
  }
});

app.listen(5000, () => console.log("✅ Cohere Chatbot running on port 5000"));
