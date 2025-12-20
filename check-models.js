import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.OPEN_AI_KEY || process.env.OPEN_AI_KEY; 

if (!API_KEY) {
  console.error("❌ No API Key found in .env");
  process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

console.log("🔍 Checking available models...");

try {
  const response = await fetch(url);
  const data = await response.json();

  if (data.models) {
    console.log("\n✅ Available Models:");
    data.models.forEach((model) => {
      if (model.supportedGenerationMethods.includes("generateContent")) {
        console.log(`- ${model.name.replace("models/", "")}`);
      }
    });
  } else {
    console.log("❌ Error:", data);
  }
} catch (error) {
  console.error("❌ Request Failed:", error);
}