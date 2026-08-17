import OpenAI from "openai";

console.log(
  "OpenRouter Key:",
  process.env.OPENROUTER_API_KEY ? "FOUND" : "MISSING"
);

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1"
});