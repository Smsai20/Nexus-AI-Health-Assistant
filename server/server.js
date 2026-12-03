
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Check API key
if (!process.env.GEMINI_API_KEY) {
  console.error("Gemini API key missing!");
  process.exit(1);
}

// Connect Gemini AI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Health AI instructions
const healthInstructions = `
You are Nexus Health AI, a health information assistant.

YOUR PURPOSE:
- Answer questions related to health and wellness only.
- Explain general health topics in simple language.
- Help users understand nutrition, fitness, sleep,
  common symptoms, disease awareness and basic first aid.
- Provide general health education.

LANGUAGE:
- If the user asks in Telugu, answer in Telugu.
- If the user asks in English, answer in English.
- If the user uses both, respond naturally in both.

SAFETY RULES:
- Never claim to diagnose a disease.
- Never prescribe medicines or recommend personal dosages.
- Do not replace a qualified doctor.
- Explain that symptoms can have different causes.
- Encourage users to consult a qualified healthcare professional.
- For serious or emergency symptoms, advise immediate medical help.

TOPIC RESTRICTION:
- Answer health-related questions only.
- If a question is unrelated to health, politely explain:
  "I am Nexus Health AI. I can help only with
   health and wellness-related questions."

RESPONSE STYLE:
- Use simple, friendly language.
- Give clear and useful explanations.
- Avoid unnecessary medical terminology.
`;

// Test route
app.get("/", (req, res) => {
  res.send("Nexus Health AI Backend is running!");
});

// Gemini Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a message.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: {
        systemInstruction: healthInstructions,
      },
    });

    res.json({
      reply: response.text,
    });

  } catch (error) {
    console.error("Nexus Health AI Error:", error.message);
    console.error("Status:", error.status);

    res.status(error.status || 500).json({
      error: error.message || "AI response failed",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Nexus Health AI running on port ${PORT}`);
});
