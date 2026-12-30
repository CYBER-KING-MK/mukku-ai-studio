import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "Server API key is not configured. Add OPENAI_API_KEY in Vercel Environment Variables." });
  try {
    const { message } = req.body || {};
    if (typeof message !== "string" || !message.trim()) return res.status(400).json({ error: "Please enter a message." });
    if (message.length > 12000) return res.status(413).json({ error: "Message is too long." });
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({ model: process.env.OPENAI_CHAT_MODEL || "gpt-4.1-mini", input: message.trim() });
    return res.status(200).json({ reply: response.output_text || "No text response returned." });
  } catch (error) {
    console.error("Chat API error:", error?.status || error?.message || "unknown");
    return res.status(500).json({ error: "AI request failed. Check API billing, model access and Vercel function logs." });
  }
}