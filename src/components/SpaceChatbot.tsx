import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  User,
  Trash2,
  Camera,
  ImagePlus,
  X,
  Crosshair,
  Maximize2,
} from 'lucide-react';
import { Error403Banner } from './Error403Banner';
import { LightboxImage } from './ImageLightboxModal';
import { analyzeImageOpticalMetrics } from '../utils/imageSkyAnalyzer';
import { DeviceViewMode } from './DeviceViewBar';
import { getCachedChatResponse, setCachedChatResponse } from '../utils/spaceCache';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  imagePreview?: string;
  timestamp: string;
  isForbidden?: boolean;
  statusCode?: number;
  forbiddenMessage?: string;
  googleSearchUrl?: string;
  isStreaming?: boolean;
  suggestedQueries?: string[];
}

interface SpaceChatbotProps {
  deviceView?: DeviceViewMode;
  externalPrompt?: string;
  onClearExternalPrompt?: () => void;
  onImageClick?: (image: LightboxImage) => void;
}

// Lightweight markdown formatter for rich, readable astronomical responses
const FormattedSpaceMessage: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');

  const renderInlineBold = (line: string) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1.5" />;

        if (line.startsWith('### ') || line.startsWith('## ') || line.startsWith('# ')) {
          const clean = line.replace(/^#{1,3}\s+/, '');
          return (
            <h4
              key={idx}
              className="text-sm font-bold text-cyan-300 pt-2 pb-0.5 tracking-tight"
            >
              {renderInlineBold(clean)}
            </h4>
          );
        }

        if (line.startsWith('- ') || line.startsWith('* ') || line.startsWith('• ')) {
          const clean = line.replace(/^[-*•]\s+/, '');
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-cyan-400 mt-0.5 select-none">•</span>
              <span className="flex-1 text-slate-200">{renderInlineBold(clean)}</span>
            </div>
          );
        }

        return (
          <p key={idx} className="text-slate-200">
            {renderInlineBold(rawLine)}
          </p>
        );
      })}
    </div>
  );
};

export const SpaceChatbot: React.FC<SpaceChatbotProps> = ({
  deviceView = 'full',
  externalPrompt,
  onClearExternalPrompt,
  onImageClick,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi! I’m **Chroma AI**, your astrophysics and Earth-science AI guide. Ask me anything about **Earth in space**, planets, stars, or black holes—or tap the camera and upload buttons below to snap or upload a night-sky photo and identify what you see!\n\nIf you ask about something outside Earth and space, I’ll respond with Error 403 and link you directly to Google.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedQueries: [
        'Give me a complete astronomical breakdown of Polaris (North Star)',
        'How does Earth look from orbit, the Moon, and Voyager 1?',
        'How do black holes work, and is Earth safe?',
        'Explain Earth’s magnetosphere and how auroras form',
      ],
    },
  ]);

  const [input, setInput] = useState('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const chatListRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Scroll only inside the internal chat list container (never moves the outer page)
  useEffect(() => {
    if (chatListRef.current && messages.length > 1) {
      chatListRef.current.scrollTop = chatListRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    return () => {
      stopChatCamera();
    };
  }, []);

  // Attach camera stream cleanly after <video> element mounts
  useEffect(() => {
    if (isCameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [isCameraOpen]);

  useEffect(() => {
    if (externalPrompt) {
      sendMessage(`Tell me about the star ${externalPrompt} in full astronomical detail`);
      onClearExternalPrompt?.();
    }
  }, [externalPrompt, onClearExternalPrompt]);

  const startChatCamera = async () => {
    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }
      streamRef.current = stream;
      setIsCameraOpen(true);
    } catch {
      fileInputRef.current?.click();
    }
  };

  const stopChatCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  const captureChatPhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64 = canvas.toDataURL('image/jpeg', 0.88);
    stopChatCamera();
    setAttachedImage(base64);
  };

  const handleChatFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setAttachedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const sendMessage = async (queryText?: string) => {
    const textToSend = (queryText !== undefined ? queryText : input).trim();
    const imageToSend = queryText !== undefined ? null : attachedImage;

    if ((!textToSend && !imageToSend) || isLoading) return;

    const displayUserText =
      textToSend || 'Identify the stars, constellations, or celestial objects in this photo.';
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMessage: Message = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text: displayUserText,
      imagePreview: imageToSend || undefined,
      timestamp: nowTime,
    };

    // Smart Local Cache check (Memory -> localStorage): 0ms instant hit without calling the API
    const cachedHit = getCachedChatResponse(displayUserText, imageToSend);
    if (cachedHit) {
      const cachedAiMessage: Message = {
        id: `ai-cache-${Date.now()}`,
        role: 'assistant',
        text: cachedHit.text,
        timestamp: nowTime,
        isForbidden: cachedHit.isForbidden,
        statusCode: cachedHit.statusCode,
        forbiddenMessage: cachedHit.forbiddenMessage,
        googleSearchUrl: cachedHit.googleSearchUrl,
        isStreaming: false,
      };
      setMessages((prev) => [...prev, userMessage, cachedAiMessage]);
      setInput('');
      setAttachedImage(null);
      return;
    }

    const aiMessageId = `ai-${Date.now()}`;
    const historySnapshot = messages
      .filter((m) => !m.isForbidden && m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setAttachedImage(null);
    setIsLoading(true);

    try {
      const imageMetrics = imageToSend
        ? await analyzeImageOpticalMetrics(imageToSend)
        : undefined;

      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: displayUserText,
          imageBase64: imageToSend || undefined,
          mimeType: imageToSend ? 'image/jpeg' : undefined,
          imageMetrics,
          history: historySnapshot,
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error('Stream unavailable');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = '';
      let streamStarted = false;
      let accumulatedText = '';
      let cachedSaved = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const events = sseBuffer.split('\n\n');
        sseBuffer = events.pop() || '';

        for (const rawEvent of events) {
          const line = rawEvent.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          let evt: any;
          try {
            evt = JSON.parse(jsonStr);
          } catch {
            continue;
          }

          if (evt.type === 'status' && evt.statusCode === 200) {
            setIsLoading(false);
            if (!streamStarted) {
              streamStarted = true;
              setMessages((prev) => [
                ...prev,
                {
                  id: aiMessageId,
                  role: 'assistant',
                  text: '',
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  statusCode: 200,
                  isStreaming: true,
                },
              ]);
            }
          } else if (evt.type === 'chunk') {
            setIsLoading(false);
            const delta = evt.delta || '';
            accumulatedText += delta;
            if (!streamStarted) {
              streamStarted = true;
              setMessages((prev) => [
                ...prev,
                {
                  id: aiMessageId,
                  role: 'assistant',
                  text: delta,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  statusCode: 200,
                  isStreaming: true,
                },
              ]);
            } else {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === aiMessageId ? { ...m, text: m.text + delta } : m
                )
              );
            }
          } else if (evt.type === 'forbidden') {
            setIsLoading(false);
            const forbiddenText =
              evt.forbiddenMessage || 'Error 403: Out of Earth and Space Scope.';
            setCachedChatResponse(
              displayUserText,
              {
                text: forbiddenText,
                statusCode: 403,
                isForbidden: true,
                forbiddenMessage: evt.forbiddenMessage,
                googleSearchUrl: evt.googleSearchUrl,
              },
              imageToSend
            );
            cachedSaved = true;

            setMessages((prev) => [
              ...prev.filter((m) => m.id !== aiMessageId),
              {
                id: aiMessageId,
                role: 'assistant',
                text: forbiddenText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isForbidden: true,
                statusCode: 403,
                forbiddenMessage: evt.forbiddenMessage,
                googleSearchUrl: evt.googleSearchUrl,
              },
            ]);
          } else if (evt.type === 'done') {
            if (!cachedSaved && accumulatedText.trim()) {
              setCachedChatResponse(
                displayUserText,
                {
                  text: accumulatedText,
                  statusCode: 200,
                  isForbidden: false,
                },
                imageToSend
              );
              cachedSaved = true;
            }
            setMessages((prev) =>
              prev.map((m) =>
                m.id === aiMessageId ? { ...m, isStreaming: false } : m
              )
            );
          }
        }
      }

      if (!cachedSaved && accumulatedText.trim()) {
        setCachedChatResponse(
          displayUserText,
          {
            text: accumulatedText,
            statusCode: 200,
            isForbidden: false,
          },
          imageToSend
        );
      }
    } catch (err) {
      console.error('Chat error:', err);
      setIsLoading(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          role: 'assistant',
          text: 'Error 403: Unable to resolve inquiry in the Earth & Space database.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isForbidden: true,
          statusCode: 403,
          forbiddenMessage:
            'This inquiry could not be resolved in the Earth & Space database. Search on Google below.',
          googleSearchUrl: `https://www.google.com/search?q=${encodeURIComponent(displayUserText)}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        text: 'Session refreshed. Ask me in depth about **Earth in space**, or take/upload a photo of the night sky to identify stars.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedQueries: [
          'Identify Sirius and explain its binary system',
          'How does Earth look from deep space?',
          'Explain the life cycle of Betelgeuse in Orion',
        ],
      },
    ]);
  };

  return (
    <section aria-label="Chroma AI Chatbot" className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
            <Bot className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-white truncate">
              Chroma AI Chat
            </h2>
            <p className="text-xs text-slate-400 truncate">
              Earth in space &amp; photo star identification · Automatic phone &amp; laptop camera
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClearHistory}
          className="flex items-center justify-center w-10 h-10 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
          title="Clear Chat History"
          aria-label="Clear Chat History"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Embedded Live Camera Modal Inside Chat */}
      {isCameraOpen && (
        <div className="relative rounded-2xl overflow-hidden border-2 border-cyan-500/50 bg-black aspect-video max-h-[400px] flex items-center justify-center shadow-2xl">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4">
            <div className="flex justify-between text-xs font-mono text-cyan-400">
              <span>CHAT STAR CAMERA</span>
              <span>ALIGN WITH SKY</span>
            </div>
            <div className="self-center flex items-center justify-center w-28 h-28 border border-cyan-400/40 rounded-full">
              <Crosshair className="w-8 h-8 text-cyan-400 opacity-70" />
            </div>
            <div className="text-xs font-mono text-slate-400">AUTO-DETECT</div>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
            <button
              type="button"
              onClick={captureChatPhoto}
              className="flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-full shadow-xl cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-4 h-4" />
              <span>Attach Sky Photo</span>
            </button>

            <button
              type="button"
              onClick={stopChatCamera}
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700 cursor-pointer"
              aria-label="Cancel Camera"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Chat Container */}
      <div
        className={`flex flex-col ${
          deviceView === 'phone' ? 'h-[520px]' : 'h-[580px] sm:h-[620px]'
        } rounded-2xl border border-slate-800 bg-[#060810] overflow-hidden shadow-2xl`}
      >
        {/* Messages Stream */}
        <div ref={chatListRef} className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-5">
          {messages.map((msg, msgIndex) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`flex items-start gap-2.5 sm:gap-3 max-w-full sm:max-w-3xl ${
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

                <div className="space-y-2 min-w-0 flex-1">
                  {msg.isForbidden ? (
                    <Error403Banner
                      query={
                        (msgIndex > 0 && messages[msgIndex - 1]?.role === 'user'
                          ? messages[msgIndex - 1].text
                          : '') || 'non-space query'
                      }
                      message={msg.forbiddenMessage}
                      googleUrl={msg.googleSearchUrl}
                      onTrySample={(sample) => sendMessage(sample)}
                    />
                  ) : (
                    <div
                      className={`p-3.5 sm:p-4 rounded-xl ${
                        msg.role === 'user'
                          ? 'bg-cyan-600 text-white shadow-md text-sm leading-relaxed'
                          : 'bg-slate-900/90 border border-slate-800 text-slate-200'
                      }`}
                    >
                      {msg.imagePreview && (
                        <button
                          type="button"
                          onClick={() =>
                            onImageClick?.({
                              src: msg.imagePreview!,
                              title: 'Attached Sky Capture',
                              subtitle: 'Sent to Chroma AI Chat',
                              filename: 'space_ai_chat_photo.jpg',
                            })
                          }
                          className="group relative mb-2.5 rounded-lg overflow-hidden border border-white/20 block max-w-[240px] cursor-pointer"
                          title="Click to view and download"
                        >
                          <img
                            src={msg.imagePreview}
                            alt="Attached sky capture"
                            className="w-full h-auto max-h-48 object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Maximize2 className="w-4 h-4 text-white" />
                          </div>
                        </button>
                      )}

                      {msg.role === 'user' ? (
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                      ) : (
                        <FormattedSpaceMessage text={msg.text} />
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
                            msg.statusCode === 403 ? 'text-rose-400 font-semibold' : 'text-emerald-400'
                          }
                        >
                          {msg.isStreaming ? 'Streaming...' : `Status ${msg.statusCode}`}
                        </span>
                      </>
                    )}
                  </div>

                  {msg.suggestedQueries && msg.suggestedQueries.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.suggestedQueries.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => sendMessage(q)}
                          className="px-2.5 py-1.5 text-xs font-mono text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-md transition-colors cursor-pointer text-left"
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

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-cyan-400 border border-slate-700 flex items-center justify-center">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono text-cyan-300">
                Connecting to orbital telemetry...
              </div>
            </div>
          )}
        </div>

        {/* Attached Photo Preview Bar */}
        {attachedImage && (
          <div className="px-4 py-2.5 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={attachedImage}
                alt="Photo ready to send"
                className="w-12 h-12 rounded-lg object-cover border border-cyan-500/50 shrink-0"
              />
              <span className="text-xs text-slate-300 truncate">
                Photo attached — press Send to identify stars
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAttachedImage(null)}
              className="p-2 text-slate-400 hover:text-rose-400 cursor-pointer"
              aria-label="Remove attached photo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Input Form with Direct Camera & Photo Upload */}
        <div className="p-3 sm:p-4 border-t border-slate-800 bg-[#05070d]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2"
          >
            {/* Camera Capture Button (Phone & Laptop Automatic) */}
            <button
              type="button"
              onClick={startChatCamera}
              disabled={isLoading}
              title="Take photo with camera"
              aria-label="Take photo with camera"
              className="flex items-center justify-center w-11 h-11 text-cyan-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <Camera className="w-4 h-4" />
            </button>

            {/* Upload Image Button */}
            <label
              title="Upload sky photo"
              aria-label="Upload sky photo"
              className="flex items-center justify-center w-11 h-11 text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <ImagePlus className="w-4 h-4" />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleChatFileSelect}
                className="hidden"
              />
            </label>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                attachedImage
                  ? 'Add a question about this sky photo or press Send...'
                  : 'Ask about Earth in space or identify any star...'
              }
              className="flex-1 min-w-0 px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
            />

            <button
              type="submit"
              disabled={isLoading || (!input.trim() && !attachedImage)}
              aria-label="Send message"
              className="flex items-center justify-center w-11 h-11 text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer disabled:opacity-40 shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
