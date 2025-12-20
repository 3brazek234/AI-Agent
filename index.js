import { getMessages, insertMessage } from "./src/db.js";
import { runLLM } from "./src/ai.js";
import ora from "ora"; // 1. استدعاء المكتبة
const userInput = process.argv[2];

if (!userInput) {
  console.log("Please provide a message");
  process.exit(1);
}

const main = async () => {
  try {
    const saveSpinner = ora("Saving your message...").start();
    await insertMessage(userInput, "user");

    saveSpinner.succeed("Message saved!");
    const chatHistory = await getMessages();

    const aiSpinner = ora("AI is thinking...").start(); 
    aiSpinner.color = "yellow";
    const aiResponseObj = await runLLM(chatHistory);
    const aiText = aiResponseObj.choices[0].message.content;

    console.log("--------------------------------");
    console.log("AI Response:", aiText);
    console.log("--------------------------------");
    aiSpinner.stop();
    await insertMessage(aiText, "model");
    console.log("AI response saved.");
  } catch (error) {
    console.error("Error in main loop:", error);
  }
};

main();
