
import { GoogleGenAI, Type } from "@google/genai";

export async function generateCardSuggestions(word: string) {
  // FIX: Initialize GoogleGenAI right before the API call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Gere um exemplo de uso para a palavra em inglês: "${word}". Retorne um JSON com uma frase de exemplo, a tradução da frase e o significado detalhado da palavra.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentence: { type: Type.STRING, description: "A sentence in English using the word" },
            translation: { type: Type.STRING, description: "The Portuguese translation of the sentence" },
            meaning: { type: Type.STRING, description: "The detailed meaning of the word in Portuguese" }
          },
          required: ["sentence", "translation", "meaning"]
        }
      }
    });
    
    // FIX: Using response.text property directly (not as a method) as per Gemini API guidelines
    const text = response.text;
    return text ? JSON.parse(text.trim()) : null;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
}