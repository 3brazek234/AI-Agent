import "dotenv/config";
import { getMessages, insertMessage } from "./src/db.js";
import { runLLM } from "./src/ai.js";

const userInput = process.argv[2];

if (!userInput) {
  console.log("Please provide a message");
  process.exit(1);
}

const main = async () => {
  try {
    console.log("Saving user message...");
    await insertMessage(userInput, "user");

    console.log("Fetching chat history...");
    const chatHistory = await getMessages();

    console.log("Sending to AI...");
    const aiResponseObj = await runLLM(chatHistory);
    const aiText = aiResponseObj.choices[0].message.content;

    console.log("--------------------------------");
    console.log("AI Response:", aiText);
    console.log("--------------------------------");

    await insertMessage(aiText, "model");
    console.log("AI response saved.");
  } catch (error) {
    console.error("Error in main loop:", error);
  }
};

main();
