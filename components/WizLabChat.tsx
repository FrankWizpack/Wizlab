"use client";

import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const quickPrompts = [
  "300g granola pouch with zipper",
  "1kg dog treats bag with matte finish",
  "250g coffee bag with valve",
  "Supplement powder sachets for US market",
];

export default function WizLabChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Tell me what you are packing. I’ll help you explore suitable packaging formats, materials, finishes, and sourcing directions before you request a quote.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(text?: string) {
    const userInput = (text || input).trim();
    if (!userInput || loading) return;

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userInput },
    ];

    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessages([
          ...newMessages,
          {
            role: "assistant",
            content:
              data.error ||
              "Sorry, WizLab had trouble responding. Please try again.",
          },
        ]);
        return;
      }

      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (error) {
      console.error(error);
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "Sorry, WizLab had trouble responding. Please try again or contact our team directly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-2xl backdrop-blur-xl overflow-hidden">
      <div className="border-b border-white/10 px-6 py-5 flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold text-white">Talk to WizLab</div>
          <div className="text-sm text-neutral-400">AI Packaging Advisor</div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
          <Sparkles size={14} />
          Online
        </div>
      </div>

      <div className="h-[480px] overflow-y-auto px-6 py-6 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[86%] whitespace-pre-line rounded-3xl px-5 py-4 text-sm leading-6 ${
                message.role === "user"
                  ? "bg-white text-neutral-950"
                  : "border border-white/10 bg-neutral-900/80 text-neutral-200"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="rounded-3xl border border-white/10 bg-neutral-900/80 px-5 py-4 text-sm text-neutral-400">
              WizLab is thinking...
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-white/10 px-6 py-5">
        <div className="mb-4 flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendMessage(prompt)}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-neutral-300 transition hover:bg-white/10"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="flex gap-3 rounded-3xl border border-white/10 bg-neutral-950/80 p-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            placeholder="Example: 300g granola pouch, recyclable, matte finish..."
            className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-neutral-500"
          />
          <Button
            onClick={() => sendMessage()}
            className="rounded-2xl bg-white text-neutral-950 hover:bg-neutral-200"
          >
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}