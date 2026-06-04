import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message?.trim()) {
      return Response.json(
        {
          success: false,
          message: "Message is required",
        },
        {
          status: 400,
        }
      );
    }

    const response =
      await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: message,
      });

    return Response.json({
      success: true,
      answer: response.text,
    });
  } catch (error) {
    console.error("Gemini Error:", error);

    return Response.json(
      {
        success: false,
        message: "Không thể kết nối Gemini",
      },
      {
        status: 500,
      }
    );
  }
}