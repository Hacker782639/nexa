import { connection } from "next/server";

export async function GET() {
  await connection();

  const chatAvailable = Boolean(process.env.GROQ_API_KEY?.trim());
  const liveAvailable = Boolean(process.env.GEMINI_API_KEY?.trim());
  const imageAvailable = Boolean(
    process.env.CLOUDFLARE_ACCOUNT_ID?.trim() &&
    process.env.CLOUDFLARE_API_TOKEN?.trim()
  );

  return Response.json({
    liveAvailable,
    chatAvailable,
    imageAvailable,
    mode: chatAvailable && liveAvailable && imageAvailable ? "live" : "partial",
    models: {
      chat: process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile",
      live: process.env.GEMINI_LIVE_MODEL?.trim() || "gemini-3.8-live",
      image:
        process.env.CLOUDFLARE_IMAGE_MODEL?.trim() ||
        "@cf/black-forest-labs/flux-1-schnell",
    },
  });
}
