import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { Message } from "@/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { message, conversationId } = await request.json();

    if (!message || !conversationId) {
      return NextResponse.json(
        { error: "Message and conversationId are required" },
        { status: 400 },
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key is not configured" },
        { status: 500 },
      );
    }

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful AI assistant. Provide clear, concise, and accurate responses.",
        },
        {
          role: "user",
          content: message,
        },
      ],
      max_tokens: 2048,
      temperature: 0.7,
    });

    const assistantMessage =
      response.choices[0]?.message?.content || "No response";

    const responseMessage: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: assistantMessage,
      timestamp: new Date(),
    };

    return NextResponse.json({
      message: responseMessage,
      conversationId,
    });
  } catch (error) {
    console.error("OpenAI API error:", error);

    return NextResponse.json(
      {
        error: "Failed to get response from OpenAI",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
