import { connection } from "next/server";

export async function GET() {
  await connection();
  const hasApiKey = Boolean(process.env.GEMINI_API_KEY?.trim());

  return Response.json({
    liveAvailable: hasApiKey,
    mode: hasApiKey ? "live" : "demo",
    models: {
      live: "gemini-3.8-live",
      text: "gemini-3.8-flash",
      image: "gemini-3.1-flash-image",
      tts: "gemini-3.8-flash-tts",
    },
  });
}
