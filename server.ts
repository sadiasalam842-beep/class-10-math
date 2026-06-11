import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Setup JSON body parser with increased limit for base64 canvas images
app.use(express.json({ limit: "10mb" }));

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // In many environments, the key is injected by the workspace.
    // If not found, let's gracefully fail during requests rather than crashing on boot.
    console.warn("WARNING: GEMINI_API_KEY is not defined or is placeholder. AI recognition will return guided instructions.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Endpoint: Translate/recognize canvas-drawn handwriting (Bangla, English, Math)
app.post("/api/recognize", async (req: express.Request, res: express.Response): Promise<void> => {
  try {
    const { image } = req.body;
    if (!image) {
      res.status(400).json({ error: "Missing image data" });
      return;
    }

    // Strip out the dataURL type header to isolate pure base64 bytes
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

    const ai = getGeminiClient();
    if (!ai) {
      // Return a simulated, helpful mock response with configuration guidelines
      // if the developer's api key hasn't been set up yet.
      res.json({
        text: "a² + 2ab + b² = (a+b)²",
        latex: "a^2 + 2ab + b^2 = (a+b)^2",
        note: "Note: Gemini API key not configured yet. Set GEMINI_API_KEY in the Secrets panel."
      });
      return;
    }

    // Call the correct, modern gemini-3.5-flash model for multi-modal text extraction
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: "image/png",
            data: base64Data,
          },
        },
        {
          text: `You are an expert Math Handwriting OCR and Bangla script extractor.
          The attached image is a drawing/writing done by an instructor on a digital whiteboard.
          It might contain mathematical formulas (squares, cubes, fraction algebraic terms, derivatives), Bangla text, or English text.
          
          TASK:
          1. Extract whatever text, phrases, numbers or mathematical formulas are drawn on the canvas.
          2. Convert any mathematical formulas into clean, formatted mathematical text or a clean LaTeX string (for example, express exponents with carat like a^2, fractions like a/b or \\frac{a}{b}, square roots like \\sqrt{x}).
          3. If there is Bangla writing, preserve and output the clean digital Bangla text.
          4. Output ONLY the finalized converted text/formula itself. Do NOT write any introduction, conversational fluff, explanations, or code blocks.
          
          Output format expectations:
          - If they drew "(a+b)^2", reply only with: (a + b)² = a² + 2ab + b²
          - If they wrote "মান নির্ণয়", reply only with: মান নির্ণয়
          - Keep it short, clean, and directly return the extracted fonts.`
        }
      ],
      config: {
        temperature: 0.1, // low temperature for precise extraction
      }
    });

    const recognizedText = response.text ? response.text.trim() : "";
    
    // Attempt some basic latex translation based on response
    let latexStr = recognizedText;
    if (!latexStr.includes("$") && (latexStr.includes("^") || latexStr.includes("\\"))) {
      latexStr = `${latexStr}`;
    }

    res.json({
      text: recognizedText,
      latex: latexStr
    });
  } catch (error: any) {
    console.error("Gemini OCR Recognition Error:", error);
    res.status(500).json({
      error: "Failed to perform AI handwriting recognition",
      details: error.message || error
    });
  }
});

// API Endpoint: Translate/transliterate Banglish to proper Unicode Bangla using Gemini API
app.post("/api/translit", async (req: express.Request, res: express.Response): Promise<void> => {
  try {
    const { text } = req.body;
    if (!text) {
      res.status(400).json({ error: "Missing text to translit" });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.json({
        text: text + " (Note: Gemini API key not configured yet. Live AI conversion falls back.)"
      });
      return;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are an expert Banglish to Bengali converter. Convert this Banglish text (Bengali written in english alphabets) to proper Unicode Bangla text. Keep the mathematical symbols, equations, exponents, variables (like x, y, a, b, c, p, q, n, ^, =, -, +, /, etc.) intact. Maintain formatting and line breaks exactly. 
      Input text: "${text}"
      Output ONLY the final converted Bangla text. Do not provide any introduction, explanation, quotes, or markdown format blocks.`
    });

    res.json({
      text: response.text ? response.text.trim() : text
    });
  } catch (error: any) {
    console.error("Gemini Translit Error:", error);
    res.status(500).json({
      error: "Failed to perform AI transliteration",
      details: error.message || error
    });
  }
});

// Configure Vite middleware or custom static server based on environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode: Use Vite dev middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode: Serve built client assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SSC Firestorm Classroom server active on http://localhost:${PORT}`);
  });
}

startServer();
