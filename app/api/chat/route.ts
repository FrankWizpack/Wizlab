import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { WIZLAB_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages are required." },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create(
      {
        model: "gpt-4.1-nano",
        messages: [
          {
            role: "system",
            content: WIZLAB_SYSTEM_PROMPT,
          },
          ...messages,
        ],
        temperature: 0.4,
        max_tokens: 400,
      },
      {
        timeout: 60000,
      }
    );

    const reply = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Unknown server error";

    return NextResponse.json(
      { error: `WizLab API error: ${errorMessage}` },
      { status: 500 }
    );
  }
}