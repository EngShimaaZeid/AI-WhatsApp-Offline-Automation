# AI WhatsApp Offline Automation

A fully **offline-capable** WhatsApp bot that uses **local AI models** via **Ollama** to generate intelligent responses — no cloud API required. Built with `whatsapp-web.js` and Node.js, this bot runs entirely on your machine, ensuring privacy and control.

> 🔐 **No internet? No problem.** Runs locally using models like `gemma2:9b`, `llama3`, or `phi3`.

---

## 🚀 Features

- ✅ **Offline AI**: Powered by [Ollama](https://ollama.com) – no OpenAI, no fees
- 💬 **Smart Responses**: Uses local LLMs (e.g., Gemma2, Llama3) for natural conversations
- 📱 **WhatsApp Integration**: Connects via WhatsApp Web using `whatsapp-web.js`
- 🔌 **REST API**: Send messages programmatically via HTTP (`POST /message`)
- 🧩 **Lightweight & Fast**: No dependency on external APIs
- 🛡️ **Private & Secure**: All data stays on your device

## 🛠️ Technologies Used

- [Node.js](https://nodejs.org) – JavaScript runtime
- [whatsapp-web.js](https://wwebjs.dev) – WhatsApp automation
- [Ollama](https://ollama.com) – Local LLM runner
- Express.js – REST API server
- Axios – HTTP client for Ollama API

## 🚦 Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org) v18+
- [Ollama](https://ollama.com/download) (installed and running)
- A WhatsApp account for pairing

### 2. Install Dependencies

```bash
npm install whatsapp-web.js express body-parser axios qrcode-terminal