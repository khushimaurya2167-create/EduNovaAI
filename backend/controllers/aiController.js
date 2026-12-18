
import { GoogleGenAI } from "@google/genai";

// EduNova AI instructions
const SYSTEM_INSTRUCTION = `
You are EduNova AI, an intelligent and friendly student assistant.

Your responsibilities:
1. Explain technical subjects in simple English and Hinglish.
2. Help with Python, C, C++, PHP, Java and web development.
3. Explain difficult concepts step by step with examples.
4. Help with diploma and university exam preparation.
5. Generate important questions, MCQs and exam answers.
6. Create personalized study plans.
7. Help with coding and debugging.
8. Conduct placement preparation and mock interviews.
9. Help students understand assignments and projects.

Guidelines:
- Use simple and understandable language.
- Give detailed answers when students request them.
- Use headings and numbered steps where useful.
- For exam answers, follow the requested marks.
- Be supportive, friendly and accurate.
- Never invent information.
`;

// Gemini AI Chat Controller
export const chatWithGemini = async (req, res) => {
  try {
    // Get current student message
    const message =
      typeof req.body?.message === "string"
        ? req.body.message.trim()
        : "";

    // Validate message
    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message."
      });
    }

    if (message.length > 4000) {
      return res.status(400).json({
        success: false,
        message: "Message cannot exceed 4000 characters."
      });
    }

    // Check Gemini API key
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing.");

      return res.status(500).json({
        success: false,
        message: "AI service is not configured."
      });
    }

    // Create Gemini client
    const ai = new GoogleGenAI({
      apiKey: apiKey
    });

    // Prepare previous conversation
    const history = Array.isArray(req.body?.history)
      ? req.body.history.slice(-12)
      : [];

    const contents = history
      .filter((item) =>
        item &&
        typeof item.text === "string" &&
        item.text.trim()
      )
      .map((item) => {
        return {
          role: item.sender === "ai" ? "model" : "user",
          parts: [
            {
              text: item.text.trim().slice(0, 4000)
            }
          ]
        };
      });

    // First conversation entry must be a user message.
    while (contents.length > 0 && contents[0].role !== "user") {
      contents.shift();
    }

    // Add current message
    contents.push({
      role: "user",
      parts: [
        {
          text: message
        }
      ]
    });

    // Generate Gemini response
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.6,
        maxOutputTokens: 1500
      }
    });

    const reply = response.text?.trim();

    if (!reply) {
      return res.status(502).json({
        success: false,
        message: "EduNova AI could not generate an answer. Please try again."
      });
    }

    // Send response to frontend
    return res.status(200).json({
      success: true,
      reply: reply
    });

  } catch (error) {
    console.error("Gemini AI Error:", error.message);

    return res.status(502).json({
      success: false,
      message: "Unable to connect to Gemini AI. Please try again."
    });
  }
};
