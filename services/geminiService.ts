import { GoogleGenAI, Type } from "@google/genai";
import { StrategyAnalysis } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-2.5-flash';

export const analyzeStrategyCode = async (codeSnippet: string): Promise<StrategyAnalysis> => {
  try {
    const prompt = `
      Analyze the following trading strategy source code or description for a Mobile Trading Bot.
      
      Code/Description:
      ${codeSnippet.substring(0, 5000)}

      Output JSON with:
      1. "summary": A concise 1-2 sentence description of the strategy (e.g., Scalping on EURUSD, Trend following with MA crossover).
      2. "riskLevel": "Low", "Medium", or "High".
      3. "recommendations": An array of 3 strings containing specific advice for running this on a mobile hosting environment (e.g., needs low latency VPS, battery optimization, push notification setup).
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["summary", "riskLevel", "recommendations"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    return JSON.parse(text) as StrategyAnalysis;
  } catch (error) {
    console.error("Analysis failed", error);
    return {
      summary: "Could not analyze strategy. Please ensure valid code is provided.",
      riskLevel: "Medium",
      recommendations: ["Check internet stability", "Monitor manually initially", "Ensure VPS uptime"]
    };
  }
};

export const sendChatMessage = async (history: { role: 'user' | 'model', text: string }[], newMessage: string) => {
  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: "You are a helpful support assistant for 'Trading On-The-Go', a service that hosts Expert Advisors (EAs) on mobile bots. Keep answers short, professional, and related to trading automation.",
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;
  } catch (error) {
    console.error("Chat failed", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};
