import { useState, useRef, useEffect } from "react";
import { chatbotAPI } from "@/services/api";
import { useLanguage } from "@/contexts/LanguageContext";
import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Send,
  Bot,
  User,
  Loader2,
  Sparkles,
  ShoppingBag,
  BookOpen,
  HelpCircle,
} from "lucide-react";

interface ChatMessage {
  id: number;
  role: "user" | "bot";
  content: string;
  type?: string;
  products?: any[];
  education?: any[];
  timestamp: Date;
}

const quickActions = [
  { label: "What is Early Blight?", icon: HelpCircle },
  { label: "How to treat Late Blight?", icon: Sparkles },
  { label: "Products for Leaf Mold?", icon: ShoppingBag },
  { label: "Learn about Spider Mites", icon: BookOpen },
];

const ChatbotPage = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "bot",
      content:
        "Hello! 🌱 I'm your AgriAssist farming assistant. I can help you with:\n\n• **Disease information** - symptoms, causes, treatment\n• **Product recommendations** - what to use for specific diseases\n• **Crop guidance** - what to grow\n• **Learning resources** - articles and videos\n\nAsk me anything about farming!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      role: "user",
      content: msg,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await chatbotAPI.send(msg);
      const botMsg: ChatMessage = {
        id: Date.now() + 1,
        role: "bot",
        content: res.data.message,
        type: res.data.type,
        products: res.data.products || res.data.relatedProducts,
        education: res.data.education,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "bot",
          content: "Sorry, I encountered an error. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const formatMessage = (text: string) => {
    // Convert markdown-ish formatting to HTML
    return text
      .replace(/## (.*)/g, '<h3 class="text-lg font-bold mb-2 mt-1">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/\n• /g, '<br/>• ')
      .replace(/\n---\n/g, '<hr class="my-2 border-border/50"/>')
      .replace(/\n/g, "<br/>");
  };

  return (
    <MainLayout>
      <div className="container py-6 max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 text-violet-400 text-sm font-medium mb-3">
            <Bot className="h-4 w-4" />
            AI Assistant
          </div>
          <h1 className="font-serif text-3xl bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
            {t("chatbot_title")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">{t("chatbot_subtitle")}</p>
        </div>

        {/* Messages Area */}
        <Card className="flex-1 overflow-hidden flex flex-col">
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                {/* Avatar */}
                <div
                  className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                    msg.role === "bot"
                      ? "bg-violet-500/20 text-violet-400"
                      : "bg-emerald-500/20 text-emerald-400"
                  }`}
                >
                  {msg.role === "bot" ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-emerald-600 text-white rounded-tr-md"
                      : "bg-muted rounded-tl-md"
                  }`}
                >
                  <div
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: formatMessage(msg.content),
                    }}
                  />

                  {/* Inline Products */}
                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.products.slice(0, 3).map((p: any) => (
                        <div
                          key={p.id || p.name}
                          className="flex items-center gap-3 bg-background/50 rounded-lg p-2.5"
                        >
                          <ShoppingBag className="h-4 w-4 text-emerald-400 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate">{p.name}</p>
                            <p className="text-xs text-emerald-400 font-bold">₹{p.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Inline Education */}
                  {msg.education && msg.education.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.education.slice(0, 3).map((e: any) => (
                        <a
                          key={e.id || e.title}
                          href={e.content_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 bg-background/50 rounded-lg p-2.5 hover:bg-background/80 transition"
                        >
                          <BookOpen className="h-4 w-4 text-blue-400 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate">{e.title}</p>
                            <p className="text-xs text-blue-400">{e.type}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}

                  <p className="text-[10px] opacity-50 mt-1.5">
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-violet-500/20 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-violet-400" />
                </div>
                <div className="bg-muted rounded-2xl rounded-tl-md px-4 py-3">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 bg-violet-400 rounded-full animate-bounce" />
                    <div
                      className="h-2 w-2 bg-violet-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="h-2 w-2 bg-violet-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </CardContent>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-3">
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action) => (
                  <Button
                    key={action.label}
                    variant="outline"
                    size="sm"
                    className="justify-start gap-2 text-xs h-auto py-2.5"
                    onClick={() => sendMessage(action.label)}
                  >
                    <action.icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{action.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t p-4">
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
                placeholder={t("chatbot_placeholder")}
                disabled={loading}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={!input.trim() || loading}
                className="bg-violet-600 hover:bg-violet-700 gap-2"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ChatbotPage;
