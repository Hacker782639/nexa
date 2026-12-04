import { GoogleGenAI } from "@google/genai";

interface ArtimindRequestBody {
  prompt?: string;
  style?: string;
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
    const body = (await req.json()) as ArtimindRequestBody;
    const rawPrompt = body.prompt?.trim();
    const style = body.style?.trim() || "Afrofuturism";
    if (!rawPrompt) {
      return Response.json({ error: "Prompt is required" }, { status: 400 });
    }

    const client = new GoogleGenAI({ apiKey });

    // Step 1: Enrich visitor imagination into a vivid, student-safe visual prompt
    const enhancer = await client.interactions.create({
      model: "gemini-3.8-flash",
      input: `Transform this visitor's imagination or poem into one vivid, family-friendly visual illustration prompt in the "${style}" art style. Keep all core details faithful, enhance lighting, texture, and Africanfuturistic warmth. Output only the final visual prompt in under 70 words:\n\n"${rawPrompt}"`,
    });

    const enhancedPrompt = enhancer.output_text?.trim() || `${rawPrompt}, ${style} digital illustration`;

    // Step 2: Generate illustration with Gemini 3.1 Flash Image (Nano Banana 2)
    const imageInteraction = await client.interactions.create({
      model: "gemini-3.1-flash-image",
      input: enhancedPrompt,
      response_modalities: ["image"],
    });

    const image = imageInteraction.output_image;
    if (!image?.data) {
      return Response.json(
        { error: "Image model did not return image data." },
        { status: 502 }
      );
    }

    const mimeType = image.mime_type || "image/png";
    return Response.json({
      demoFallback: false,
      enhancedPrompt,
      imageUrl: `data:${mimeType};base64,${image.data}`,
    });
  } catch (err) {
    console.error("NEXA /api/artimind error:", err);
    return Response.json(
      { error: "Unable to generate artwork right now." },
      { status: 500 }
    );
  }
}
