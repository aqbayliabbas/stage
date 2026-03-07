import { GoogleGenerativeAI } from "@google/generative-ai";
import { STAGE_SYSTEM_PROMPT } from "@/lib/stage-prompt";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(request: NextRequest) {
    try {
        const { messages, systemPrompt } = await request.json();

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: "Gemini API key not configured" },
                { status: 500 }
            );
        }

        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash",
            systemInstruction: systemPrompt || STAGE_SYSTEM_PROMPT,
        });

        // Convert messages to Gemini format
        const geminiHistory = messages.slice(0, -1).map((msg: { role: string; content: string }) => ({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.content }],
        }));

        // Safety: Gemini requires history to start with "user" and alternate roles
        // If history starts with "model", prepend a user message
        if (geminiHistory.length > 0 && geminiHistory[0].role === "model") {
            geminiHistory.unshift({
                role: "user",
                parts: [{ text: "Start the brand discovery session." }],
            });
        }

        const chat = model.startChat({
            history: geminiHistory,
        });

        const lastMessage = messages[messages.length - 1];
        const result = await chat.sendMessage(lastMessage.content);
        const response = result.response;
        const text = response.text();

        return NextResponse.json({ message: text });
    } catch (error) {
        console.error("Gemini API error:", error);
        return NextResponse.json(
            { error: "Failed to get response from AI" },
            { status: 500 }
        );
    }
}
