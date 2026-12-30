import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "Server API key is not configured. Add OPENAI_API_KEY in Vercel Environment Variables." });
  try {
    const { prompt, size = "1024x1024" } = req.body || {};
    if (typeof prompt !== "string" || !prompt.trim()) return res.status(400).json({ error: "Please enter an image prompt." });
    if (prompt.length > 4000) return res.status(413).json({ error: "Prompt is too long." });
    const allowed = ["1024x1024", "1536x1024", "1024x1536"];
    if (!allowed.includes(size)) return res.status(400).json({ error: "Unsupported image size." });
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.images.generate({ model: process.env.OPENAI_IMAGE_MODEL || "gpt-image-1", prompt: prompt.trim(), size });
    const b64 = result.data?.[0]?.b64_json;
    if (!b64) return res.status(502).json({ error: "Image provider did not return image data." });
    return res.status(200).json({ url: `data:image/png;base64,${b64}` });
  } catch (error) {
    console.error("Image API error:", error?.status || error?.message || "unknown");
    return res.status(500).json({ error: "Image generation failed. Check API billing, model access and Vercel function logs." });
  }
}