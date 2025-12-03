require("dotenv").config();
const ai = require("./src/ai");
const userMessages = process.argv[2];
if (!userMessages) {
    console.log("Please provide a message");
    process.exit(1);
}

console.log(ai.runLLM(userMessages));