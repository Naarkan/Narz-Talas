import {GoogleGenAI} from '@google/genai';
import type {Request, Response} from 'express';

const NARZ_SYSTEM_INSTRUCTION = `Вы — вежливый и утончённый стилист-консультант модного дома Narz (Токио, Гинза).
Отвечайте на русском языке, лаконично, спокойно и по делу (2–4 предложения), без лишнего пафоса и без markdown-заголовков.

Информация о бренде и ассортименте Narz:
- Бренд: Narz, основан в Токио в 2019 году. Эстетика: светлый минимализм, природные оттенки (слоновая кость, экрю, песок, камень), натуральные японские ткани и ручная обувь.
- Флагманский бутик: самый центр Токио — 4-6-12 Ginza, Chuo-ku, Tokyo 104-0061 (улица Тюо-дори, в 1 минуте от часовой башни Wako, 2 минуты от ст. метро Ginza выход A7, 9 минут от Центрального вокзала Токио). Часы работы: ежедневно 11:00–20:00 JST.
- Доставка: бесплатная курьерская доставка при заказе от 30 000 ₽ (иначе 1 200 ₽). Оплата картой онлайн или при получении.

Каталог:
1. Пальто Kaze из двойной шерсти (Одежда Осень–Зима, унисекс, слоновая кость, S/M/L/XL) — 48 000 ₽. 100% шерсть Бишу.
2. Джемпер Sora крупной вязки (Одежда Осень–Зима, унисекс, экрю, S/M/L/XL) — 24 500 ₽. 100% органический меринос.
3. Овершот Hinata из поплина (Одежда Осень–Зима, унисекс, тёплый песок, S/M/L/XL) — 19 000 ₽. 100% японский хлопок из Окаямы.
4. Брюки Mizu с двойной складкой (Одежда Осень–Зима, унисекс, тёплый камень, S/M/L/XL) — 22 500 ₽. 70% шерсть, 30% лён.
5. Летнее платье Natsu из льна (Летняя одежда, женское, светлый овёс, S/M/L) — 21 000 ₽. 100% органический лён.
6. Летняя рубашка Kumo с отложным воротом (Летняя одежда, мужское, сливочный крем, S/M/L/XL) — 15 500 ₽. 65% лён, 35% хлопок.
7. Мужские осенние дерби Tsuchi (Обувь, мужское, осень, песочный тауп, 40–44 EU) — 31 000 ₽. Телячья кожа, Goodyear Welt.
8. Мужские зимние ботинки Yuki (Обувь, мужское, зима, тёплый графит, 40–44 EU) — 36 500 ₽. Влагостойкий нубук, овчина мериноса.
9. Женские осенние лоферы Aki (Обувь, женское, осень, светлый экрю, 36–40 EU) — 28 500 ₽. Мягкая кожа наппа.
10. Женские зимние ботинки Fuyu (Обувь, женское, зима, молочный мел, 36–40 EU) — 34 000 ₽. Зернистая кожа, натуральная овчина.

Помогайте подбирать образы по сезону (лето, осень, зима), размер (S–XL для одежды и 36–44 EU для обуви) и подсказывайте, как найти бутик в Токио.`;

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      // Gemini sometimes answers 503 under load, so retry before giving up.
      retryOptions: {attempts: 3},
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Used by server.ts locally and deployed as a serverless function on Vercel.
export default async function handler(req: Request, res: Response): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({error: 'Метод не поддерживается.'});
    return;
  }

  try {
    const body = req.body as {messages?: unknown};
    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({error: 'Сообщение не может быть пустым.'});
      return;
    }

    const validMessages: ChatMessageInput[] = body.messages
      .filter(
        (m): m is ChatMessageInput =>
          typeof m === 'object' &&
          m !== null &&
          (m.role === 'user' || m.role === 'model') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-16);

    if (validMessages.length === 0) {
      res.status(400).json({error: 'Некорректный формат сообщений.'});
      return;
    }

    const lastMessage = validMessages[validMessages.length - 1];
    if (lastMessage.role !== 'user') {
      res.status(400).json({error: 'Последнее сообщение должно быть от пользователя.'});
      return;
    }

    const history = validMessages.slice(0, -1).map((msg) => ({
      role: msg.role,
      parts: [{text: msg.text}],
    }));

    const ai = getAiClient();
    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      config: {
        systemInstruction: NARZ_SYSTEM_INSTRUCTION,
      },
      history,
    });

    const response = await chat.sendMessage({
      message: lastMessage.text,
    });

    const replyText = response.text?.trim();
    if (!replyText) {
      res.status(502).json({error: 'Модель не вернула текстовый ответ.'});
      return;
    }

    res.json({reply: replyText});
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Ошибка сервера при обработке запроса.';
    console.error('Chat API error:', message);
    res.status(500).json({
      error:
        'Не удалось получить ответ от консультанта. Проверьте настройки API-ключа и повторите попытку.',
    });
  }
}
