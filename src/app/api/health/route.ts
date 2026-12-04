import { connection } from "next/server";

export async function GET() {
  await connection();

  const chatAvailable = Boolean(process.env.GROQ_API_KEY?.trim());
  const imageAvailable = Boolean(process.env.GEMINI_API_KEY?.trim());

  return Response.json({
    liveAvailable: imageAvailable,
    chatAvailable,
    imageAvailable,
    mode: chatAvailable && imageAvailable ? "live" : "partial",
    models: {
      chat: process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile",
      image: process.env.GEMINI_IMAGE_MODEL?.trim() || "gemini-3.1-flash-image",
    },
  });
}
