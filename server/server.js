import "dotenv/config.js";
import express from "express";
import multer from "multer";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API });

const GEMINI_MODEL = "gemini-2.5-flash";

app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"], // Frontend Vite
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.options("*", cors());

app.use(express.json());

const PORT = 3000;

app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running! Use POST /text for AI chat",
    endpoints: {
      "POST /text": "Chat with Gemini AI",
      "POST /image": "Upload and analyze image",
      "POST /document": "Upload and analyze document",
      "POST /generate-from-audio": "Upload and analyze audio",
      "GET /health": "Server health check",
    },
    instructions: "Use Postman or frontend app to use POST endpoints",
  });
});

app.post("/text", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    res.status(200).json({ result: response.text });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/image", upload.single("image"), async (req, res) => {
  const { prompt } = req.body;
  const base64Image = req.file.buffer.toString("base64");

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        { text: prompt, type: "text" },
        { inlineData: { data: base64Image, mimeType: req.file.mimetype } },
      ],
    });
    res.status(200).json({ result: response.text });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/document", upload.single("document"), async (req, res) => {
  const { prompt } = req.body;
  const base64Document = req.file.buffer.toString("base64");

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          text: prompt ?? "Tolong buatkan ringkasan dari dokumen berikut",
          type: "text",
        },
        { inlineData: { data: base64Document, mimeType: req.file.mimetype } },
      ],
    });
    res.status(200).json({ result: response.text });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/generate-from-audio", upload.single("audio"), async (req, res) => {
  const { prompt } = req.body;
  const base64Audio = req.file.buffer.toString("base64");

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          text: prompt ?? "Tolong buatkan transkrip dari audio berikut",
          type: "text",
        },
        { inlineData: { data: base64Audio, mimeType: req.file.mimetype } },
      ],
    });
    res.status(200).json({ result: response.text });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
