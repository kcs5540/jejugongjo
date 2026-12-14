"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, ChevronRight, MessageCircle, PhoneCall, Send, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

interface ChatMessage {
  id: number;
  role: "assistant" | "user";
  text: string;
}

const FAQ_CHIPS = [
  "태양광 없어도 신청 가능한가요?",
  "전기요금 누진세 안 오르나요?",
  "지원금 980만 원·자부담 420만 원 안내",
  "선정 후 진행 서류·절차 안내",
];

export function AiHeatpumpChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: `안녕하세요! ${SITE_CONFIG.company.name} ${SITE_CONFIG.company.teamName} 24시 AI 안내입니다.\n주택용·사회복지시설·소상공인(숙박업소) 히트펌프 보조금이나 무료 실사에 대해 편하게 물어보세요!`,
    },
  ]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          text:
            data.reply ||
            "답변을 불러오지 못했습니다. 아래 무료 실사 신청을 이용해 주세요.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          text: `일시적인 연결 지연이 발생했습니다. 본사 대표전화(${SITE_CONFIG.contact.phoneDisplay}) 또는 아래 무료 실사 폼을 이용해 주세요.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleJumpToForm = () => {
    setIsOpen(false);
    const el = document.getElementById("consult-form");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed right-3 bottom-3.5 z-50 sm:right-6 sm:bottom-6">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="24시 AI 히트펌프 안내 챗봇"
          className="flex h-[500px] w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[hsl(218,68%,15%)] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold">24시 AI 히트펌프 상담</p>
                <p className="text-[11px] text-white/75">
                  {SITE_CONFIG.company.name} 본사 공식 · {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="챗봇 창 닫기"
              className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-muted/35 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                    msg.role === "user"
                      ? "bg-primary text-white"
                      : "border border-border bg-white text-foreground shadow-xs"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-border bg-white px-3.5 py-2 text-xs text-muted-foreground">
                  답변을 정리하고 있습니다...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* One-click FAQ & Form Jump */}
          <div className="border-t border-border bg-white px-3 pt-2.5 pb-1.5">
            <div className="flex gap-1.5 overflow-x-auto pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {FAQ_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="shrink-0 rounded-full border border-primary/15 bg-muted/60 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-primary hover:text-white"
                >
                  {chip}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleJumpToForm}
              className="mt-1 flex w-full items-center justify-center gap-1 rounded-xl bg-accent/10 py-1.5 text-xs font-bold text-accent hover:bg-accent/15"
            >
              <span>본사 무료 현장 실사 바로 신청하기</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="궁금한 내용을 입력하세요..."
              aria-label="AI 상담 질문 입력"
              className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="메시지 전송"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white disabled:opacity-40"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : (
        <div className="flex flex-col items-end gap-2">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            aria-label={`${SITE_CONFIG.company.name} 본사 상담 전화 ${SITE_CONFIG.contact.phoneDisplay}`}
            className="btn-premium flex w-[156px] items-center justify-center gap-1.5 rounded-full bg-accent px-3.5 py-2.5 text-xs font-extrabold whitespace-nowrap text-white shadow-xl shadow-accent/30 hover:opacity-95 sm:w-[178px] sm:gap-2 sm:px-5 sm:py-3.5 sm:text-sm"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="24시 AI 히트펌프 안내 챗봇 열기"
            className="btn-premium flex w-[156px] items-center justify-center gap-1.5 rounded-full bg-primary px-3.5 py-2.5 text-xs font-bold whitespace-nowrap text-white shadow-xl shadow-primary/30 hover:opacity-95 sm:w-[178px] sm:gap-2 sm:px-5 sm:py-3.5 sm:text-sm"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#ff859d] sm:h-5 sm:w-5" aria-hidden="true" />
            <span>24시 AI 상담</span>
          </button>
        </div>
      )}
    </div>
  );
}
