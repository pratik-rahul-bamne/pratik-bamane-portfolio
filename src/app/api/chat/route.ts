import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { portfolioData } from "@/data/portfolio";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { message: "AI is not configured yet. Please add your Gemini API key to .env.local as GEMINI_API_KEY" },
        { status: 200 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: portfolioData.chatbotContext,
    });

    // Gemini requires history to start with a 'user' turn.
    // Filter out: the initial bot greeting (role=assistant at idx 0)
    // and the last message (sent separately via sendMessage).
    const rawHistory = messages.slice(0, -1).filter(
      (msg: { role: string; content: string }, idx: number) =>
        !(idx === 0 && msg.role === "assistant")
    );

    // Drop leading model turns (safety net) — Gemini rejects them
    let startIdx = 0;
    while (startIdx < rawHistory.length && rawHistory[startIdx].role !== "user") {
      startIdx++;
    }
    const safeHistory = rawHistory.slice(startIdx);

    const history = safeHistory.map((msg: { role: string; content: string }) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({ history });

    const lastMessage = messages[messages.length - 1];
    const result = await chat.sendMessage(lastMessage.content);
    const text = result.response.text();

    return NextResponse.json({ message: text });
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error("Chat API error:", errMsg);

    // User-friendly messages for common errors
    if (errMsg.includes("429") || errMsg.includes("quota")) {
      return NextResponse.json(
        { message: "The AI is temporarily unavailable due to high demand. Please try again in a few moments! 🙏" },
        { status: 200 }
      );
    }
    if (errMsg.includes("API_KEY") || errMsg.includes("401")) {
      return NextResponse.json(
        { message: "AI configuration error. Please contact Pratik to fix the API key." },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: "Something went wrong. Please try again!" },
      { status: 200 }
    );
  }
}
