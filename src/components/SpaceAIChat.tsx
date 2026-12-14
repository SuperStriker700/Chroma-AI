import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  ShieldAlert,
  Compass,
  ExternalLink,
  RefreshCw,
  Search,
} from 'lucide-react';
import { ChatMessage } from '../types/space';
import { Error403Banner } from './Error403Banner';

interface SpaceAIChatProps {
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
}

export const SpaceAIChat: React.FC<SpaceAIChatProps> = ({
  initialPrompt,
  onClearInitialPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Greetings. I am Chroma AI. My intelligence is calibrated strictly for Earth in space, celestial mechanics, astrophysics, and star identification. What orbital or stellar inquiries do you have today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      celestialContext: {
        primarySubject: 'Space AI Core',
        category: 'Orbital & Stellar Intelligence',
        cosmicDistanceOrAltitude: 'Heliocentric Orbit',
        notableFact: 'Earth moves at 29.78 km/s through interplanetary space.',
      },
      suggestedQueries: [
        'How fast does Earth move through the cosmos?',
        'How does Earth’s magnetic field deflect solar wind?',
        'Identify the brightest star visible from Earth',
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState(initialPrompt || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSubmitting]);

  // When initialPrompt prop arrives, autofill or submit
  useEffect(() => {
    if (initialPrompt) {
      setInputValue(initialPrompt);
      onClearInitialPrompt?.();
    }
  }, [initialPrompt, onClearInitialPrompt]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim() || isSubmitting) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/space/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.isForbidden
          ? data.forbiddenMessage || 'This inquiry lies outside Earth and orbital space science.'
          : data.replyText || 'Astronomical transmission received.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isForbidden: data.isForbidden,
        statusCode: data.statusCode,
        errorCode: data.errorCode,
        forbiddenMessage: data.forbiddenMessage,
        googleSearchUrl: data.googleSearchUrl,
        celestialContext: data.celestialContext,
        suggestedQueries: data.suggestedQueries,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: 'Error 403: Orbital transmission boundary reached.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isForbidden: true,
        statusCode: 403,
        errorCode: 'Error 403: Forbidden - Out of Orbital Domain',
        forbiddenMessage: 'The inquiry could not be resolved in the Earth & Space database.',
        googleSearchUrl: `https://www.google.com/search?q=${encodeURIComponent(text)}`,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-[750px] rounded-2xl border border-slate-800 bg-[#05070d]/90 backdrop-blur-md overflow-hidden shadow-2xl">
      {/* Chat Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>Chroma AI Intelligence</span>
              <span className="text-xs font-mono font-normal text-cyan-400">
                [EARTH &amp; SPACE EXCLUSIVE]
              </span>
            </h3>
            <span className="text-xs text-slate-400">
              Domain boundary active · Non-space queries divert to Google
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSendMessage('Give me a chocolate brownie baking recipe')}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-mono text-rose-300 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/60 rounded-lg transition-colors cursor-pointer"
            title="Simulate user prompt's Error 403 Google diversion"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Simulate Error 403</span>
          </button>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.role === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`flex items-start gap-3 max-w-3xl ${
                msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-mono ${
                  msg.role === 'user'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-cyan-400 border border-slate-700'
                }`}
              >
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className="space-y-2">
                {/* Regular or 403 Message Card */}
                {msg.isForbidden ? (
                  <Error403Banner
                    query={messages.find((m, i) => i > 0 && messages[i - 1]?.role === 'user')?.content || 'diverted query'}
                    message={msg.forbiddenMessage}
                    googleUrl={msg.googleSearchUrl}
                    onTrySample={(sample) => handleSendMessage(sample)}
                  />
                ) : (
                  <div
                    className={`p-4 rounded-xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-cyan-600 text-white shadow-md'
                        : 'bg-slate-900/80 border border-slate-800 text-slate-200'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>

                    {/* Celestial Context Pill */}
                    {msg.celestialContext && (
                      <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-300">
                        {msg.celestialContext.primarySubject && (
                          <span>Subject: {msg.celestialContext.primarySubject}</span>
                        )}
                        {msg.celestialContext.cosmicDistanceOrAltitude && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Scale: {msg.celestialContext.cosmicDistanceOrAltitude}</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 px-1">
                  <span>{msg.timestamp}</span>
                  {msg.statusCode && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          msg.statusCode === 403 ? 'text-rose-400' : 'text-emerald-400'
                        }
                      >
                        Status {msg.statusCode}
                      </span>
                    </>
                  )}
                </div>

                {/* Suggested Queries if available */}
                {msg.suggestedQueries && msg.suggestedQueries.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {msg.suggestedQueries.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleSendMessage(q)}
                        className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-md transition-colors cursor-pointer text-left"
                      >
                        → {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {isSubmitting && (
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-slate-800 text-cyan-400 border border-slate-700 flex items-center justify-center">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span>Synthesizing orbital astrophysics &amp; star charts...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/90">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask Chroma AI about Earth in space, stars, orbits, or test out-of-scope queries..."
            className="flex-1 px-4 py-2.5 text-sm bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            disabled={isSubmitting || !inputValue.trim()}
            className="flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
