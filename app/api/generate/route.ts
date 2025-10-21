import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

type Platform = "Instagram" | "Twitter" | "LinkedIn" | "Telegram";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, platform } = body;

    if (!topic || !platform) {
      return NextResponse.json(
        { error: "Тема и платформа обязательны" },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API ключ не настроен" },
        { status: 500 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Бесплатная модель
      messages: [
        {
          role: "user",
          content: `Создай короткий, интересный пост для ${platform} на тему ${topic}. Добавь 3 релевантных хэштега.`,
        },
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const content = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Ошибка при генерации поста:", error);
    return NextResponse.json(
      { error: "Ошибка при генерации поста. Проверьте API ключ и попробуйте снова." },
      { status: 500 }
    );
  }
}

