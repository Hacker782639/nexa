import { GoogleGenAI, Modality } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Gemini is not configured on the server." },
      { status: 503 },
    );
  }

  const model = process.env.GEMINI_LIVE_MODEL?.trim() || "gemini-3.8-live";

  try {
    const client = new GoogleGenAI({
      apiKey,
      httpOptions: { apiVersion: "v1alpha" },
    });

    const token = await client.authTokens.create({
      config: {
        uses: 1,
        expireTime: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        newSessionExpireTime: new Date(Date.now() + 60 * 1000).toISOString(),
        liveConnectConstraints: {
          model: `models/${model}`,
          config: {
            responseModalities: [Modality.AUDIO],
            sessionResumption: {},
          },
        },
      },
    });

    if (!token.name) {
      console.error("Gemini returned no ephemeral token name.");
      return NextResponse.json(
        { error: "Gemini couldn't authorize voice chat." },
        { status: 502 },
      );
    }

    return NextResponse.json({ token: token.name, model });
  } catch (error) {
    console.error("NEXA token endpoint:", error);
    return NextResponse.json(
      { error: "Couldn't start NEXA voice chat." },
      { status: 502 },
    );
  }
}
