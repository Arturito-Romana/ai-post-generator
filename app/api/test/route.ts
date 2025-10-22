import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Проверяем переменные окружения
    const hasApiKey = !!process.env.OPENAI_API_KEY;
    const apiKeyLength = process.env.OPENAI_API_KEY?.length || 0;
    
    return NextResponse.json({
      status: "OK",
      hasApiKey,
      apiKeyLength,
      message: hasApiKey 
        ? `API ключ найден (${apiKeyLength} символов)` 
        : "API ключ НЕ найден!",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json({
      status: "ERROR",
      error: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 });
  }
}
