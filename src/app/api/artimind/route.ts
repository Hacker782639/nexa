interface ArtimindRequestBody {
  prompt?: string;
  style?: string;
}

interface CloudflareImageResponse {
  success?: boolean;
  result?: {
    image?: string;
  };
  errors?: Array<{
    message?: string;
  }>;
}

export async function POST(req: Request) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();
  const model =
    process.env.CLOUDFLARE_IMAGE_MODEL?.trim() ||
    "@cf/black-forest-labs/flux-1-schnell";

  if (!accountId || !apiToken) {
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
      return Response.json(
        { error: "Describe the artwork you want to create." },
        { status: 400 }
      );
    }

    if (rawPrompt.length > 1200) {
      return Response.json(
        { error: "Please shorten your art description to 1,200 characters." },
        { status: 413 }
      );
    }

    const enhancedPrompt = [
      "Create one original, exceptionally polished, visually coherent image.",
      `Art direction: ${style}.`,
      `Visitor's idea: ${rawPrompt}`,
      "Preserve the meaning and important details. Use professional composition, realistic lighting, rich balanced colors, fine textures, and convincing depth.",
      "When appropriate, include thoughtful African and Nigerian visual inspiration without stereotypes.",
      "Make it imaginative, family-friendly, and suitable for a student innovation exhibition.",
      "No captions, watermarks, signatures, logos, borders, or random text.",
    ].join("\n\n");

    if (enhancedPrompt.length > 2048) {
      return Response.json(
        { error: "Please shorten your description and try again." },
        { status: 413 }
      );
    }

    const endpoint =
      `https://api.cloudflare.com/client/v4/accounts/` +
      `${encodeURIComponent(accountId)}/ai/run/${model.split("/").map(encodeURIComponent).join("/")}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: enhancedPrompt,
        steps: 4,
      }),
      signal: AbortSignal.timeout(90000),
      cache: "no-store",
    });

    const data = (await response.json()) as CloudflareImageResponse;

    if (!response.ok || !data.success || !data.result?.image) {
      console.error(
        "ARTIMIND Cloudflare error:",
        response.status,
        data.errors?.map((item) => item.message).filter(Boolean)
      );

      return Response.json(
        {
          error:
            "ARTIMIND couldn't generate that image. Please try again shortly.",
        },
        { status: response.status === 429 ? 429 : 502 }
      );
    }

    return Response.json({
      demoFallback: false,
      enhancedPrompt,
      imageUrl: `data:image/jpeg;base64,${data.result.image}`,
    });
  } catch (err) {
    console.error("NEXA /api/artimind error:", err);

    return Response.json(
      {
        error:
          "ARTIMIND couldn't create that image right now. Please try again.",
      },
      { status: 502 }
    );
  }
}
