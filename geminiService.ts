
import { GoogleGenAI } from "@google/genai";
import { Transaction } from "./types";

export const getFinancialInsights = async (transactions: Transaction[]) => {
  // Always use process.env.API_KEY directly in the named parameter.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";

  const prompt = `
    Based on the following transactions, provide a short, professional, and friendly financial insight in 2 sentences. 
    Transactions: ${JSON.stringify(transactions.slice(0, 5))}
    Format your response as simple text.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    // Directly access the .text property from the response object.
    return response.text || "You're doing a great job managing your finances today!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Keep tracking your expenses to build better financial habits.";
  }
};
