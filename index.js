import axios from "axios";
import express from "express";
import bodyParser from "body-parser";
import qrcode from "qrcode-terminal";
import { Client } from "whatsapp-web.js";

const app = express();
app.use(bodyParser.json());

// System prompt for consistent tone and behavior
const stylePrompt = `
You are a helpful personal assistant with a formal yet friendly tone.
- Keep responses concise, clear, and polite.
- If the user messages in English, reply in English.
- Avoid emojis unless extremely rare.
- Never use Arabic in your response if the input is in English.

Message:
`;


// Initialize WhatsApp client
const client = new Client();

// Generate QR code for authentication
client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
  console.log("📱 Scan the QR code above using your phone's WhatsApp to log in");
});

// WhatsApp is ready
client.on("ready", () => {
  console.log("✅ WhatsApp bot is ready and running!");
});

// Handle incoming messages
client.on("message", async (msg) => {
  console.log(`📩 Message from ${msg.from}: ${msg.body}`);

  try {
    // Send request to local Ollama API with Gemma 2 model
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "gemma2:9b",
      prompt: stylePrompt + msg.body,
      stream: false,
    });

    // Extract generated reply
    const reply = response.data.response.trim();

    // Send back the AI-generated response
    await msg.reply(reply);
  } catch (error) {
    console.error("❌ Error generating response:", error.message);
    await msg.reply("Sorry, there was an error processing your message. Please try again later.");
  }
});

// Initialize the WhatsApp client
client.initialize();

// Optional API endpoint to send WhatsApp messages externally
app.post("/message", async (req, res) => {
  const { number, message } = req.body;

  if (!number || !message) {
    return res.status(400).json({ error: "Number and message are required" });
  }

  try {
    await client.sendMessage(number + "@c.us", message);
    console.log(`📤 Message sent to ${number}`);
    return res.json({ status: "Message sent successfully" });
  } catch (err) {
    console.error("❌ Failed to send message:", err);
    return res.status(500).json({ error: "Failed to send message" });
  }
});

// Start Express server
app.listen(3000, () => {
  console.log("🚀 Server is running on http://localhost:3000");
});