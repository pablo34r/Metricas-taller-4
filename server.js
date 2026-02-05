import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY // tu API key de OpenAI en .env
});

app.post("/ai-analysis", async (req, res) => {
  const { metrics, standard } = req.body;

  const prompt = `
Eres un experto en calidad de software. Analiza las siguientes métricas y da un texto claro y breve con observaciones y recomendaciones:

Métricas: ${JSON.stringify(metrics)}
Estándar: ${standard}

Escribe de manera profesional y útil para un desarrollador.
`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.6
    });

    const analysis = completion.choices[0].message.content;
    res.json({ analysis });
  } catch (error) {
    console.error(error);
    res.status(500).json({ analysis: "⚠️ No se pudo generar el análisis IA." });
  }
});

app.listen(3000, () => console.log("🤖 IA corriendo en http://localhost:3000"));
