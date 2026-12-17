"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bot, Send, Sparkles, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CHATBOT_QUICK_PROMPTS, matchChatbotRule } from "@/data/chatbotRules";
import type { ChatMessage } from "@/types";

export function ChatbotWidget({ offsetForNav }: { offsetForNav: boolean }) {
  const { chatbotOpen, setChatbotOpen, user } = useApp();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-bot",
      sender: "bot",
      text: `Halo${user ? ` ${user.name.split(" ")[0]}` : ""}! Aku Asisten Belajar Taralogi. Tanyakan apa saja seputar materi Ilmu Komputer, Simulator, Visualisasi 3D, Quick Learning, maupun Challenge.`,
      createdAt: new Date().toISOString(),
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatbotOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, chatbotOpen]);

  const sendMessage = (textRaw: string) => {
    const trimmed = textRaw.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
      createdAt: new Date().toISOString(),
    };
    const reply = matchChatbotRule(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      text: reply.text,
      recommendation: reply.recommendation,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {!chatbotOpen && (
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => setChatbotOpen(true)}
          aria-label="Buka Asisten Belajar Taralogi"
          className={`fixed right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-primary-500 text-white shadow-floating transition-all hover:bg-primary-600 lg:right-7 lg:bottom-7 lg:h-14 lg:w-14 ${
            offsetForNav ? "bottom-[98px]" : "bottom-6"
          }`}
        >
          <Sparkles className="h-5 w-5" />
        </motion.button>
      )}

      <AnimatePresence>
        {chatbotOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center lg:items-end lg:justify-end lg:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Asisten Belajar Taralogi"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setChatbotOpen(false)}
              className="absolute inset-0 bg-ink-900/40 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 flex h-[80dvh] max-h-[620px] w-full max-w-[440px] flex-col rounded-t-[28px] border border-line bg-surface shadow-sheet lg:h-[600px] lg:rounded-[28px]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-50 text-primary-500">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-[15px] font-bold text-ink-900">Asisten Belajar Taralogi</h2>
                    <p className="text-[11.5px] font-medium text-teal-500">
                      Siap membantu belajar kapan saja
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setChatbotOpen(false)}
                  aria-label="Tutup asisten"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-subtle text-ink-500 transition hover:text-ink-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
                        msg.sender === "user"
                          ? "rounded-br-md bg-primary-500 text-white"
                          : "rounded-bl-md border border-line bg-canvas text-ink-900"
                      }`}
                    >
                      {msg.text}
                      {msg.recommendation && (
                        <div className="mt-2.5">
                          <Link
                            href={msg.recommendation.href}
                            onClick={() => setChatbotOpen(false)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700 transition hover:bg-primary-100"
                          >
                            {msg.recommendation.label}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick prompts */}
              <div className="border-t border-line/70 px-4 pt-2.5 pb-2">
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {CHATBOT_QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="shrink-0 rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:border-primary-500/40 hover:bg-primary-50 hover:text-primary-700 active:scale-95"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex items-center gap-2 px-4 pt-1 pb-4 safe-bottom"
              >
                <label htmlFor="chatbot-input" className="sr-only">
                  Tulis pertanyaan untuk asisten
                </label>
                <input
                  id="chatbot-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Tanya materi, simulator, atau fitur..."
                  className="h-12 flex-1 rounded-2xl border border-line bg-canvas px-4 text-sm text-ink-900 placeholder:text-ink-500 focus:border-primary-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Kirim pesan"
                  disabled={!input.trim()}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-500 text-white transition disabled:opacity-40 active:scale-95"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
