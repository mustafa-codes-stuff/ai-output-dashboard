import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { category } = await request.json();

    if (!category) {
      return NextResponse.json({ error: "Category is required" }, { status: 400 });
    }

    const systemPrompt = `You are a business intelligence assistant. Given a topic, return ONLY a JSON object with exactly these keys:
- summary (string)
- keyFindings (array of exactly 3 strings)
- risks (array of exactly 2 strings)
- recommendation (string)

No extra text outside the JSON.`;

    const response = await fetch("https://text.pollinations.ai/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Generate insights for the category: ${category}` },
        ],
        jsonMode: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.statusText}`);
    }

    const aiResponse = await response.text();
    
    try {
      const jsonResponse = JSON.parse(aiResponse);
      return NextResponse.json(jsonResponse);
    } catch (parseError) {
      const cleanJson = aiResponse.replace(/```json/g, "").replace(/```/g, "").trim();
      return NextResponse.json(JSON.parse(cleanJson));
    }
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to connect to the AI service. Please try again." },
      { status: 500 }
    );
  }
}
