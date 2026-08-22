import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Bot, Send, X, Loader2, Sparkles } from 'lucide-react';
import { askAssistant } from '@/lib/assistant.functions';

interface Msg { role: 'user' | 'assistant'; text: string }

export function AiAssistant() {
  const ask = useServerFn(askAssistant);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: 'assistant',
      text: 'வணக்கம்! நான் தமிழ்மதி AI உதவியாளர். பாடம், வினாடி வினா அல்லது தொழில் சந்தேகங்களை தமிழ், English அல்லது Thanglish-ல் கேளுங்கள். (eg: "machine learning epdi start pannurathu?")',
    },
  ]);

  const send = async (question: string) => {
    if (!question.trim() || busy) return;
    setMessages((m) => [...m, { role: 'user', text: question }]);
    setInput('');
    setBusy(true);
    try {
      const res = await ask({ data: { question } });
      setMessages((m) => [...m, { role: 'assistant', text: res.answer }]);
    } catch (err) {
      setMessages((m) => [...m, { role: 'assistant', text: (err as Error).message || 'பிழை ஏற்பட்டது.' }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="தமிழ்மதி AI உதவியாளர்"
        className="fixed bottom-20 right-4 z-50 w-14 h-14 rounded-full bg-brand-600 hover:bg-brand-700 text-white shadow-lg flex items-center justify-center transition-colors md:bottom-5 md:right-5"
      >
        {open ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
      </button>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-0 z-50 flex flex-col border-ink-200 bg-white shadow-2xl dark:border-ink-800 dark:bg-ink-950 md:inset-auto md:bottom-24 md:right-4 md:top-auto md:max-h-[70vh] md:w-[min(92vw,22rem)] md:rounded-2xl md:border md:overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-200 dark:border-ink-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm truncate">தமிழ்மதி AI உதவியாளர்</p>
              <p className="text-xs text-ink-500 dark:text-ink-400 truncate">எதையும் கேளுங்கள். நான் உதவுகிறேன்!</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="மூடு"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-500 active:scale-95 dark:text-ink-400 md:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`text-sm rounded-xl px-3 py-2 whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-brand-600 text-white ml-8'
                    : 'bg-ink-100 dark:bg-ink-900 text-ink-800 dark:text-ink-200 mr-4'
                }`}
              >
                {m.text}
              </div>
            ))}
            {busy && (
              <div className="flex items-center gap-2 text-sm text-ink-500 dark:text-ink-400">
                <Loader2 className="w-4 h-4 animate-spin" /> யோசிக்கிறேன்...
              </div>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto border-t border-ink-200 px-3 py-2 dark:border-ink-800 md:hidden">
            {['Python உதவி', 'Concept விளக்கம்', 'Quiz help'].map((chip) => (
              <button
                key={chip}
                onClick={() => void send(chip)}
                className="shrink-0 rounded-full bg-ink-100 px-3 py-1.5 text-xs font-semibold text-ink-600 active:scale-95 dark:bg-ink-800 dark:text-ink-300"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="flex items-center gap-2 border-t border-ink-200 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] dark:border-ink-800 md:pb-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="தமிழ் / English / Thanglish-ல் கேளுங்கள்..."
              className="input flex-1"
            />
            <button type="submit" disabled={busy} className="btn-primary px-3" aria-label="அனுப்பு">
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
