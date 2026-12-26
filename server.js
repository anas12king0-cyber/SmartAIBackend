import express from "express";
import OpenAI from "openai";

const app = express();

app.use(express.json({ limit: "1mb" }));

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error("OPENAI_API_KEY is missing");
}

const openai = new OpenAI({
  apiKey: apiKey
});

app.get("/", (req, res) => {
  res.send("Smart AI Backend is running!");
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "الرجاء إرسال رسالة صحيحة"
      });
    }

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions: "أنت مساعد ذكي تتحدث باللغة العربية وتجيب بوضوح ومساعدة.",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("OpenAI error:", error.message);

    res.status(500).json({
      error: "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Smart AI server running on port ${PORT}`);
});
