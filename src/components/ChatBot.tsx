import {MessageSquare, RotateCcw, Send, X} from 'lucide-react';
import {useEffect, useRef, useState, type FormEvent} from 'react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const STARTER_PROMPTS = [
  'Подобрать осенний образ',
  'Какие размеры у зимней обуви?',
  'Где находится бутик в Токио?',
];

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Здравствуйте. Я стилист-консультант Narz в Токио. Помогу подобрать одежду, обувь по сезону, размер или сориентирую по нашему бутику в Гинзе.',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputValue('');
    setErrorText(null);
    setIsLoading(true);

    try {
      const apiMessages = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({role: m.role, text: m.text}));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({messages: apiMessages}),
      });

      const data = (await response.json()) as {reply?: string; error?: string};

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Не удалось получить ответ от консультанта.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
        },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Ошибка соединения с сервером. Попробуйте ещё раз.';
      setErrorText(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: 'Здравствуйте. Я стилист-консультант Narz в Токио. Помогу подобрать одежду, обувь по сезону, размер или сориентирую по нашему бутику в Гинзе.',
      },
    ]);
    setErrorText(null);
    setInputValue('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen ? (
        <section
          aria-label="Чат-бот консультант Narz"
          className="w-[360px] max-w-[calc(100vw-2.5rem)] h-[500px] max-h-[75vh] bg-[#FAF9F7] border border-[#E6E2DC] shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-3.5 bg-[#FFFFFF] border-b border-[#E6E2DC] flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-brand text-[20px] leading-none text-[#1A1918]">
                Narz
              </span>
              <span className="text-[12px] text-[#6B6661] truncate">
                Стилист-консультант
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="w-9 h-9 flex items-center justify-center text-[#6B6661] hover:text-[#1A1918] transition-colors cursor-pointer"
                aria-label="Начать диалог заново"
                title="Очистить чат"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 flex items-center justify-center text-[#6B6661] hover:text-[#1A1918] transition-colors cursor-pointer"
                aria-label="Закрыть чат"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-[13px] leading-[1.6] rounded-sm ${
                    msg.role === 'user'
                      ? 'bg-[#1A1918] text-[#FAF9F7]'
                      : 'bg-[#FFFFFF] border border-[#E6E2DC] text-[#1A1918]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && !isLoading && (
              <div className="pt-2 flex flex-col gap-1.5">
                <p className="text-[11px] text-[#6B6661]">Частые вопросы:</p>
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left px-3 py-2 text-[12px] text-[#1A1918] bg-[#FFFFFF] border border-[#E6E2DC] hover:border-[#1A1918] rounded-sm transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2.5 text-[13px] text-[#6B6661] bg-[#FFFFFF] border border-[#E6E2DC] rounded-sm">
                  Подбираю ответ...
                </div>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="p-3 bg-[#FFFFFF] border border-[#C99B93] text-[12px] text-[#8A3B2E] rounded-sm"
              >
                {errorText}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#FFFFFF] border-t border-[#E6E2DC] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Спросите о размере или образе..."
              disabled={isLoading}
              className="flex-1 min-w-0 px-3 py-2.5 bg-[#FAF9F7] border border-[#E6E2DC] text-[13px] text-[#1A1918] placeholder:text-[#9D978E] rounded-sm focus:border-[#1A1918] focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="w-10 h-10 flex items-center justify-center bg-[#1A1918] text-[#FAF9F7] rounded-sm hover:bg-[#33302E] transition-colors disabled:opacity-40 cursor-pointer shrink-0"
              aria-label="Отправить сообщение"
            >
              <Send className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 min-h-[44px] bg-[#1A1918] text-[#FAF9F7] text-[13px] font-medium rounded-sm shadow-lg hover:bg-[#33302E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Открыть чат с консультантом Narz"
        >
          <MessageSquare className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          <span>Консультант Narz</span>
        </button>
      )}
    </div>
  );
}
