import { Client, GatewayIntentBits } from "discord.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash-001",
  systemInstruction:
    "You are a senior DevOps and Cloud Engineer. You help users with questions about AWS, Azure, Google Cloud, Docker, Kubernetes, CI/CD pipelines, and Linux administration. Keep your answers concise, practical, and helpful for a Discord technical community.",
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  try {
    message.channel.sendTyping();

    const result = await model.generateContent(message.content);
    const response = await result.response;
    const text = response.text();

    if (text.length > 2000) {
      const chunks = text.match(/[\s\S]{1,2000}/g) || [];
      for (const chunk of chunks) {
        await message.reply(chunk);
      }
    } else {
      await message.reply(text);
    }
  } catch (error) {
    console.error("Error generating response:", error);
    await message.reply(
      "I encountered an error processing your request on the cloud server. ☁️⚠️"
    );
  }
});

client.on("interactionCreate", (interaction) => {
  console.log(interaction);
  interaction.reply("Pong! ☁️");
});

client.login(process.env.DISCORD_TOKEN);
