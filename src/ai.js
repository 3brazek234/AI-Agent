import { GoogleGenerativeAI } from "@google/generative-ai"; // التغيير هنا

const genai = new GoogleGenerativeAI(process.env.OPEN_AI_KEY);

const runLLM = async (userMessages) => {
  const model = genai.getGenerativeModel({ model: "gemini-2.0-flash" });



  const result = await model.generateContent(userMessages);
  const response = await result.response;
  const text = response.text();
   console.log(text);
  return {
      choices: [{
          message: {
              content: text,
              role: 'assistant'
          }
      }]
  };
};

export { runLLM };