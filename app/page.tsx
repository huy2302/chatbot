"use client";

import { useState } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Home() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showError, setShowError] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);

  const askAI = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");

    try {
      setLoading(true);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error();
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch {
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="h-screen bg-zinc-950 text-zinc-100 flex flex-col">
        {/* Header */}
        <div className="border-b border-zinc-800 px-6 py-4">
          <h1 className="text-lg font-semibold">
            AI Assistant
          </h1>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
            {messages.length === 0 && (
              <div className="h-full flex items-center justify-center mt-32">
                <div className="text-center">
                  <h2 className="text-3xl font-semibold mb-3">
                    AI Chatbot
                  </h2>

                  <p className="text-zinc-500">
                    Hãy nhập câu hỏi để bắt đầu.
                  </p>
                </div>
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[80%] px-5 py-4 rounded-2xl whitespace-pre-wrap leading-7 ${msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-zinc-900 border border-zinc-800"
                    }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4">
                  <div className="flex gap-2">
                    <span className="animate-pulse">
                      ●
                    </span>
                    <span className="animate-pulse delay-150">
                      ●
                    </span>
                    <span className="animate-pulse delay-300">
                      ●
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-zinc-800 bg-zinc-950">
          <div className="max-w-4xl mx-auto p-4">
            <div className="flex gap-3 items-end bg-zinc-900 border border-zinc-800 rounded-2xl p-3">
              <textarea
                rows={1}
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey
                  ) {
                    e.preventDefault();
                    askAI();
                  }
                }}
                placeholder="Nhập câu hỏi..."
                className="
                flex-1
                bg-transparent
                outline-none
                resize-none
                text-zinc-100
                placeholder:text-zinc-500
              "
              />

              <button
                onClick={askAI}
                disabled={loading}
                className="
                bg-white
                text-black
                px-4
                py-2
                rounded-xl
                font-medium
                disabled:opacity-50
              "
              >
                Gửi
              </button>
            </div>

            <p className="text-center text-xs text-zinc-500 mt-3">
              AI có thể mắc lỗi. Hãy kiểm tra lại
              các thông tin quan trọng.
            </p>
          </div>
        </div>
      </div>

      {showError && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-zinc-900 border border-zinc-700 p-6 rounded-2xl w-[400px]">
            <h2 className="text-lg font-semibold mb-3">
              Không thể kết nối
            </h2>

            <p className="text-zinc-400">
              Hệ thống AI hiện không phản hồi.
              Vui lòng thử lại sau.
            </p>

            <button
              onClick={() => setShowError(false)}
              className="
              mt-5
              px-4
              py-2
              bg-white
              text-black
              rounded-lg
            "
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </>
  );
} 