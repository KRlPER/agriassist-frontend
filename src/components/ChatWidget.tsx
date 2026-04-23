import { useState, useRef, useEffect } from "react";
import { chatbotAPI } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User, Loader2, Minimize2 } from "lucide-react";

interface ChatMsg {
  id: number;
  role: "user" | "bot";
  content: string;
  timestamp: Date;
}

import { useAuth } from "@/contexts/AuthContext";

const ChatWidget = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 0,
      role: "bot",
      content: "Hi! 🌱 Ask me anything about farming, diseases, or products!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const sendMessage = async () => {
    const msg = input.trim();
    if (!msg || loading) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", content: msg, timestamp: new Date() },
    ]);
    setInput("");
    setLoading(true);

    try {
      const res = await chatbotAPI.send(msg);
      // Strip markdown for widget
      const clean = res.data.message
        .replace(/## /g, "")
        .replace(/\*\*/g, "")
        .replace(/---/g, "");
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "bot", content: clean, timestamp: new Date() },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "bot",
          content: "Sorry, something went wrong. Try again!",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (user && user.role === "buyer") return null;

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-br from-violet-600 to-purple-700 text-white shadow-2xl hover:shadow-violet-500/30 hover:scale-110 transition-all flex items-center justify-center group"
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 border-2 border-background animate-pulse" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-6rem)] rounded-2xl border shadow-2xl bg-background flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-white">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          <div>
            <p className="text-sm font-semibold">Farm Assistant</p>
            <p className="text-[10px] opacity-80">Always here to help</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => setOpen(false)}
            className="h-7 w-7 rounded-full hover:bg-white/20 flex items-center justify-center transition"
          >
            <Minimize2 className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="h-7 w-7 rounded-full hover:bg-white/20 flex items-center justify-center transition"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-[10px] ${
                msg.role === "bot"
                  ? "bg-violet-500/20 text-violet-400"
                  : "bg-emerald-500/20 text-emerald-400"
              }`}
            >
              {msg.role === "bot" ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
            </div>
            <div
              className={`max-w-[75%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                msg.role === "user"
                  ? "bg-emerald-600 text-white rounded-tr-sm"
                  : "bg-muted rounded-tl-sm"
              }`}
            >
              {msg.content.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i < msg.content.split("\n").length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2">
            <div className="h-6 w-6 rounded-full bg-violet-500/20 flex items-center justify-center">
              <Bot className="h-3 w-3 text-violet-400" />
            </div>
            <div className="bg-muted rounded-xl rounded-tl-sm px-3 py-2">
              <div className="flex gap-1">
                <div className="h-1.5 w-1.5 bg-violet-400 rounded-full animate-bounce" />
                <div className="h-1.5 w-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                <div className="h-1.5 w-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="border-t p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-2"
        >
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about farming..."
            disabled={loading}
            className="flex-1 h-9 text-xs"
          />
          <Button
            type="submit"
            size="sm"
            disabled={!input.trim() || loading}
            className="bg-violet-600 hover:bg-violet-700 h-9 w-9 p-0"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ChatWidget;
