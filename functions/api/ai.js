

export async function onRequestPost(context) {
  try {
    const apiKey = context.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "OPENAI_API_KEY belum dipasang." },
        { status: 500 }
      );
    }

    const body = await context.request.json();
    const message = body.message;

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Pesan tidak valid." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          input: message
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || "OpenAI API error" },
        { status: response.status }
      );
    }

    return Response.json({
      reply: data.output
        ?.flatMap(item => item.content || [])
        ?.filter(item => item.type === "output_text")
        ?.map(item => item.text)
        ?.join("\n") || "Tidak ada jawaban."
    });

  } catch (error) {
    return Response.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
// GARUDA AI deployment update
