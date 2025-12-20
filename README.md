![ScreenRecording2025-12-20101433-ezgif com-video-to-gif-converter](https://github.com/user-attachments/assets/452130ce-1335-4e65-8b5f-315d1533b527)# 🤖 Smart AI Agent with Memory & Tools

![Project Banner](https://img.shields.io/badge/Status-Active-success) ![Node.js](https://img.shields.io/badge/Node.js-20-green) ![Docker](https://img.shields.io/badge/Docker-Ready-blue) ![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-orange) ![Gemini](https://img.shields.io/badge/AI-Gemini%201.5-purple)

A robust CLI-based AI Agent capable of **reasoning**, **remembering conversations**, and **interacting with the real world** using Function Calling. Built with Node.js and powered by Google Gemini.

---

## 🚀 Features

- 🧠 **Persistent Memory:** Remembers past conversations using Supabase (PostgreSQL).
- 🛠️ **Function Calling:** Can autonomously decide to fetch real-time data (e.g., Reddit trends) when needed.
- ⚡ **High Performance:** Powered by Google's **Gemini 1.5 Flash** model.
- 🐳 **Dockerized:** Ready to run anywhere with a single command.
- ✨ **Interactive CLI:** Polished user experience with loading spinners and formatted output.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **AI Model:** Google Gemini 1.5 Flash (via Google Generative AI SDK)
- **Database:** Supabase (PostgreSQL) for chat history.
- **External APIs:** Reddit API (via custom tool implementation).
- **DevOps:** Docker & Docker Hub.

---

## 📸 Demo

![Uploading ScreenRecording2025-12-20101433-ezgif.com-video-to-gif-converter.gif…]()


---

## 🏃‍♂️ Quick Start (Docker)

The easiest way to try the agent is using Docker. No Node.js installation required!

```bash
# 1. Pull the image
docker pull ahmedhamdy6778/ai-agent:latest

# 2. Run the agent (Replace YOUR_KEYS with actual values or use a .env file)
docker run -it \
  -e SUPABASE_URL="your_supabase_url" \
  -e SUPABASE_KEY="your_supabase_key" \
  -e OPEN_AI_KEY="your_google_api_key" \
  ahmedhamdy6778/ai-agent:latest "What is trending in javascript subreddit?"

  ⚙️ Local Installation
If you want to run or modify the code locally:

Clone the repository:
git clone [https://github.com/3brazek234/AI-Agent.git](https://github.com/3brazek234/AI-Agent.git)
cd ai-agent

Install dependencies:
npm install
Setup Environment Variables: Create a .env file in the root directory:
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
OPEN_AI_KEY=your_google_gemini_api_key
node index.js "Hello, who are you?"

📂 Project Structure
├── src/
│   ├── ai.js        # AI Logic & Gemini Integration
│   ├── db.js        # Supabase Connection & Queries
│   └── tools/
|             |_ reddit.js # Function Calling Definitions (Reddit API)
├── index.js         # Entry Point & CLI Logic
├── Dockerfile       # Docker Configuration
└── README.md        # Documentation

