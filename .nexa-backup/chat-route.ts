import { GoogleGenAI } from "@google/genai";
import { buildNexaSystemInstruction, extractVisitorName } from "@/lib/nexa-persona";
import type { NexaLanguage } from "@/types/nexa";

interface ChatRequestBody {
  message?: string;
  visitorName?: string | null;
  interactionId?: string | null;
  language?: NexaLanguage;
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      { demoFallback: true, reason: "GEMINI_API_KEY not configured" },
      { status: 200 }
    );
  }

  try {
    const body = (await req.json()) as ChatRequestBody;
    const userMessage = body.message?.trim();
    if (!userMessage) {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const detectedName = extractVisitorName(userMessage);
    const activeVisitorName = detectedName ?? body.visitorName ?? null;
    const language: NexaLanguage = body.language ?? "en";

    const client = new GoogleGenAI({ apiKey });
    const interaction = await client.interactions.create({
      model: "gemini-3.8-flash",
      input: userMessage,
      system_instruction: buildNexaSystemInstruction({
        visitorName: activeVisitorName,
        language,
      }),
      ...(body.interactionId
        ? { previous_interaction_id: body.interactionId }
        : {}),
    });

    const text =
      interaction.output_text ??
      "I heard you, though I had trouble forming a response. Could you ask that again?";

    return Response.json({
      demoFallback: false,
      text,
      interactionId: interaction.id,
      detectedName,
    });
  } catch (err) {
    console.error("NEXA /api/chat error:", err);
    return Response.json(
      { error: "Unable to reach Gemini right now." },
      { status: 500 }
    );
  }
}
