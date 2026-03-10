"use client";

import { useChat } from "@/hooks/useChat";

export default function ChatInline() {
  const {
    messages,
    input,
    setInput,
    isStreaming,
    messagesEndRef,
    sendMessage,
    handleKeyDown,
  } = useChat();

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="glass-card overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-evil-border/50">
          <div className="w-3 h-3 rounded-full bg-evil-red animate-pulse-slow" />
          <h3 className="text-lg font-semibold text-white">
            EVIL-AI Research Assistant
          </h3>
        </div>

        {/* Messages Area */}
        <div className="h-80 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-evil-red/20 text-white border border-evil-red/30"
                    : "bg-evil-light-gray/50 text-evil-text border border-evil-border/30"
                }`}
              >
                {msg.content || (
                  <div className="flex gap-1 py-1">
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Attribution */}
        <div className="px-6 py-1 text-center">
          <span className="text-xs text-evil-muted">
            Powered by EVIL-AI RAG
          </span>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-evil-border/50">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about EVIL-AI research..."
              disabled={isStreaming}
              className="flex-1 bg-evil-light-gray/50 border border-evil-border/50 rounded-xl px-4 py-3 text-sm text-white placeholder-evil-muted focus:outline-none focus:border-evil-red/50 transition-colors disabled:opacity-50"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isStreaming}
              className="p-3 bg-evil-red hover:bg-evil-red-dark disabled:bg-evil-light-gray disabled:opacity-50 text-white rounded-xl transition-all duration-200"
              aria-label="Send message"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
