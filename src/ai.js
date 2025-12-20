import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();
const genai = new GoogleGenerativeAI(process.env.OPEN_AI_KEY);
export const runLLM = async (chatHistory) => {
  const model = genai.getGenerativeModel({ model: "gemini-2.5-flash" });
  const prompt = chatHistory
    .map((msg) => `${msg.role}: ${msg.content}`)
    .join("\n");

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  return {
    choices: [
      {
        message: {
          content: text,
          role: "assistant",
        },
      },
    ],
  };
};
