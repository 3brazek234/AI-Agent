// src/ai.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import { toolsDefinition, functions } from "./tools/reddit.js"; 

dotenv.config();

const genai = new GoogleGenerativeAI(process.env.OPEN_AI_KEY);

export const runLLM = async (chatHistory) => {
  const model = genai.getGenerativeModel({
    model: "gemini-2.5-flash",
    tools: toolsDefinition, 
  });

  const chat = model.startChat({
    history: chatHistory.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    })),
  });

  const lastUserMessage = chatHistory[chatHistory.length - 1].content;

  let result = await chat.sendMessage(lastUserMessage);
  let response = result.response;
  let functionCalls = response.functionCalls();

  if (functionCalls && functionCalls.length > 0) {
    const call = functionCalls[0];
    const { name, args } = call;

    // بنبحث عن الدالة في الملف المستورد functions
    if (functions[name]) {
      const functionResponse = await functions[name](args);
      
      result = await chat.sendMessage([
        {
          functionResponse: {
            name: name,
            response: functionResponse,
          },
        },
      ]);
      
      response = result.response;
    }
  }

  const text = response.text();

  return {
    choices: [{ message: { content: text, role: "assistant" } }],
  };
};