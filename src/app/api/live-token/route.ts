import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Gemini is not configured on the server." },
      { status: 503 },
    );
  }

  const model = process.env.GEMINI_LIVE_MODEL || "gemini-3.8-live";
  const now = Date.now();

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1alpha/auth_tokens",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          uses: 1,
          expireTime: new Date(now + 30 * 60 * 1000).toISOString(),
          newSessionExpireTime: new Date(now + 60 * 1000).toISOString(),
          liveConnectConstraints: {
            model: `models/${model}`,
            config: {
              responseModalities: ["AUDIO"],
              sessionResumption: {},
            },
          },
        }),
        cache: "no-store",
      },
    );

    const data = await response.json();

    if (!response.ok || !data.name) {
      console.error("Gemini token response:", data);
      return NextResponse.json(
        { error: "Gemini couldn't authorize voice chat." },
        { status: 502 },
      );
    }

    return NextResponse.json({ token: data.name, model });
  } catch (error) {
    console.error("NEXA token endpoint:", error);
    return NextResponse.json(
      { error: "Couldn't start NEXA voice chat." },
      { status: 502 },
    );
  }
}
