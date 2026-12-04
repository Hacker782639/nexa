import { GoogleGenAI } from "@google/genai";

interface ArtimindRequestBody {
  prompt?: string;
  style?: string;
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "ARTIMIND image generation is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as ArtimindRequestBody;
    const rawPrompt = body.prompt?.trim();
    const style = body.style?.trim() || "Afrofuturism";

    if (!rawPrompt) {
      return Response.json({ error: "Describe the artwork you want to create." }, { status: 400 });
    }
    if (rawPrompt.length > 2500) {
      return Response.json({ error: "Please keep your art description under 2,500 characters." }, { status: 413 });
    }

    const enhancedPrompt = [
      "Create one original, exceptionally polished visual artwork.",
      `Art direction: ${style}.`,
      `Visitor's idea (preserve its meaning and important details): ${rawPrompt}`,
      "Use a strong, clear composition, intentional visual hierarchy, rich but balanced color, beautiful lighting, fine textures, depth, and professional illustration quality.",
      "When suitable to the visitor's idea, incorporate thoughtful African and Nigerian visual inspiration without relying on stereotypes.",
      "Make the result visually coherent, imaginative, family-friendly, and suitable for a student innovation exhibition.",
      "Do not add captions, watermarks, signatures, logos, borders, or random text.",
    ].join("\n\n");

    const client = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1beta" } });
    const result = await client.interactions.create({
      model: process.env.GEMINI_IMAGE_MODEL?.trim() || "gemini-3.1-flash-image",
      input: enhancedPrompt,
      response_modalities: ["image"],
    });

    const image = result.output_image;
    if (!image?.data) {
      console.error("ARTIMIND returned no image data.");
      return Response.json(
        { error: "The image service did not return an image. Please try a different prompt." },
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
      { error: "ARTIMIND couldn't create that image right now. Please try again." },
      { status: 502 }
    );
  }
}
