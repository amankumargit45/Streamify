export async function translateText(req, res) {
  try {
    const { text, targetLanguage, sourceLanguage } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Text parameter is required" });
    }

    const targetLang = targetLanguage || "English";
    const groqApiKey = process.env.GROQ_API_KEY;

    if (groqApiKey) {
      try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${groqApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "system",
                content:
                  "You are a real-time live caption translator for video calls. Translate the input speech accurately, naturally, and concisely into the requested target language. Return ONLY the translated string without any explanations, quotes, or conversational filler.",
              },
              {
                role: "user",
                content: `Translate the following spoken text into ${targetLang}:\n"${text.trim()}"`,
              },
            ],
            temperature: 0.2,
            max_tokens: 150,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const translatedText = data.choices?.[0]?.message?.content?.trim();
          if (translatedText) {
            return res.status(200).json({
              originalText: text,
              translatedText: translatedText.replace(/^["']|["']$/g, ""),
              targetLanguage: targetLang,
              source: "groq",
            });
          }
        } else {
          const errorData = await response.text();
          console.warn("Groq API error response:", errorData);
        }
      } catch (groqErr) {
        console.error("Groq API fetch error:", groqErr.message);
      }
    }

    // Fallback translation mechanism if GROQ_API_KEY is not configured or fails
    const fallbackText = `${text} (${targetLang})`;
    return res.status(200).json({
      originalText: text,
      translatedText: text, // Default to original text if fallback
      targetLanguage: targetLang,
      source: "fallback",
      note: groqApiKey ? "Groq API temporarily unavailable" : "Set GROQ_API_KEY in backend/.env for Groq LLM translations",
    });
  } catch (error) {
    console.error("Error in translateText controller:", error.message);
    return res.status(500).json({ message: "Internal server error during translation" });
  }
}
