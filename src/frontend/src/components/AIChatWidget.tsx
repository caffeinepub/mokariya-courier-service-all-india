import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, MessageCircle, Send, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

interface Message {
  id: number;
  from: "user" | "bot";
  text: string;
  time: string;
}

function getTime() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function getBotResponse(input: string): string {
  const msg = input.toLowerCase();

  // Greetings
  if (
    /^(hello|hi|hey|good morning|good evening|good afternoon|hii|helo)/.test(
      msg,
    )
  )
    return "Hello there! 👋 I'm MCSA Assistant, your personal AI for Mokariya Courier Service All India. I can help with tracking, booking, pricing, and much more. What can I do for you today?";
  if (/how are you|how r u|how do you do/.test(msg))
    return "I'm doing great, thank you for asking! 😊 Always energized and ready to assist you. How can I help you today?";
  if (/thank|thanks|thank you|ty|thx/.test(msg))
    return "You're very welcome! 🙏 It's a pleasure helping you. Is there anything else I can assist you with?";
  if (/\b(bye|goodbye|see you|see ya|later|take care)\b/.test(msg))
    return "Goodbye! 👋 Have a wonderful day. Remember, your packages are in safe hands with Mokariya Courier Service All India!";
  if (
    /what is your name|who are you|introduce yourself|what can you do|your name/.test(
      msg,
    )
  )
    return "I'm MCSA Assistant — your Personal AI for Mokariya Courier Service All India! 🤖✨ I can help you with: shipment tracking, booking, pricing estimates, delivery options, account info, general questions, and more. Ask me anything!";

  // Courier core
  if (/track|tracking|where is|shipment status/.test(msg))
    return "📦 To track your shipment, visit the Tracking page and enter your tracking number. You'll see real-time status updates: Pending → Picked Up → In Transit → Out for Delivery → Delivered. Your tracking number is provided on your booking confirmation!";
  if (/book|booking|schedule|send parcel|ship a/.test(msg))
    return "🚚 Booking is easy! Go to the Booking page, fill in sender & receiver details, choose package size, weight, delivery type, and distance. You'll receive a tracking number instantly. Want me to take you there?";
  if (/price|pricing|cost|rate|how much|charge|fee/.test(msg))
    return "💰 Our pricing depends on package size, weight, delivery type, and distance.\n\n• Express (1-2 days): Premium rate\n• Standard (3-5 days): Affordable\n• Freight (5-10 days): Best for bulk\n\nUse our Pricing Calculator page for an instant estimate!";
  if (/express|urgent|fast|same day|next day/.test(msg))
    return "⚡ Express Delivery takes just 1-2 days — perfect for urgent shipments! It's our fastest service. Book from the Booking page and select 'Express Delivery'.";
  if (/\bstandard\b/.test(msg))
    return "📬 Standard Delivery takes 3-5 days and is our most affordable option. Great for non-urgent packages across India.";
  if (/freight|cargo|heavy|bulk/.test(msg))
    return "🏭 Our Freight & Cargo service handles heavy and bulk shipments (5-10 days). Perfect for businesses with large consignments. We also offer special corporate rates!";
  if (/cancel|cancellation/.test(msg))
    return "❌ You can cancel a shipment that is still in 'Pending' status from the My Shipments page (login required). Once picked up, cancellation is not possible.";
  if (/my shipment|my order|history|past/.test(msg))
    return "📋 Login and visit My Shipments to see all your booked shipments, current status, and tracking numbers. You can also cancel pending shipments from there.";
  if (/admin|dashboard|manage/.test(msg))
    return "🔐 The Admin Panel is at /admin. Login first, then have admin role assigned. Admins can update shipment statuses and view all orders across the platform.";
  if (/contact|phone|email|support|help|customer care/.test(msg))
    return "📞 Reach us anytime!\n\n📧 support@mokariyacourier.in\n📱 +91-98765-43210\n🏢 123 Logistics Way, Ahmedabad, Gujarat 380001\n\nOur team is available 24/7 for your queries!";
  if (/local|regional|national|pan india|all india/.test(msg))
    return "🗺️ Mokariya Courier Service All India proudly covers the entire nation — 500+ cities, 28 states, all union territories! From Kashmir to Kanyakumari, we deliver.";
  if (/weight|kg|kilogram/.test(msg))
    return "⚖️ Package weight directly affects pricing. Heavier packages cost more. You can enter weight in kg when booking. We handle everything from 100g documents to 100kg+ freight!";
  if (/login|account|internet identity|sign in/.test(msg))
    return "🔑 We use Internet Identity for secure, passwordless login. Click 'Login' in the navigation bar to authenticate. It's fast, safe, and no password needed!";
  if (/eta|estimated|when will|arrive|delivery date/.test(msg))
    return "⏱️ Estimated delivery times:\n\n• Express: 1-2 business days\n• Standard: 3-5 business days\n• Freight: 5-10 business days\n\nYou'll see the ETA on your booking confirmation.";
  if (/insurance|insure|damage|lost/.test(msg))
    return "🛡️ We recommend declaring valuable items at the time of booking. For damage or loss claims, please contact support@mokariyacourier.in with your tracking number.";
  if (/cod|cash on delivery|payment/.test(msg))
    return "💳 We currently support pre-paid bookings online. For Cash on Delivery (COD) options, please contact our team at support@mokariyacourier.in.";
  if (/address|pin code|pincode|serviceable/.test(msg))
    return "📍 We serve 500+ cities across India! Enter your pincode on the Booking page to check serviceability in your area.";
  if (/return|reverse pickup/.test(msg))
    return "🔄 We offer reverse pickup (return shipment) services! Contact our support team at support@mokariyacourier.in to arrange a return shipment.";
  if (/bulk|corporate|business/.test(msg))
    return "🏢 We offer special discounted rates for corporate and bulk shipments. Contact our sales team at support@mokariyacourier.in for a custom quote!";
  if (/pack|packaging|wrap|fragile/.test(msg))
    return "📦 Packaging Tips: Use sturdy boxes, bubble wrap for fragile items, and clearly label your parcels. Secure all seams with strong packing tape. Proper packaging ensures safe delivery!";
  if (/document|envelope|letter|certificate/.test(msg))
    return "📄 We handle document delivery with express options available! Perfect for certificates, legal papers, and business documents. Secure and fast delivery across India.";

  // General knowledge
  if (/weather/.test(msg))
    return "🌤️ I don't have live weather data, but you can check weather.com or Google for current updates in your city!";
  if (/\b(time|what time is it)\b/.test(msg))
    return "⏰ I don't have the exact time, but you can check your device clock! (Hint: it's always a good time to book a shipment 😄)";
  if (/joke|funny|make me laugh/.test(msg))
    return "😄 Here's one for you:\n\nWhy did the package go to therapy?\nBecause it had too many 'FRAGILE' issues! 📦\n\nHope that made your day a little brighter!";
  if (/news/.test(msg))
    return "📰 I don't have live news access, but I can keep you updated on all your shipments! Check a news app for the latest headlines.";
  if (/(\d+)\s*[+\-*/]\s*(\d+)/.test(msg)) {
    try {
      const expr = msg.match(/(\d+\s*[+\-*/]\s*\d+)/)?.[0];
      if (expr) {
        // Safe eval substitute
        const parts = expr.match(/(\d+)\s*([+\-*/])\s*(\d+)/);
        if (parts) {
          const a = Number.parseFloat(parts[1]);
          const op = parts[2];
          const b = Number.parseFloat(parts[3]);
          let result: number;
          if (op === "+") result = a + b;
          else if (op === "-") result = a - b;
          else if (op === "*") result = a * b;
          else result = a / b;
          return `🔢 The answer is: ${result}. Need help calculating shipping costs? Try our Pricing Calculator!`;
        }
      }
    } catch (_) {
      // fall through
    }
  }
  if (/\bindia\b|\bindian\b/.test(msg))
    return "🇮🇳 Mokariya Courier Service All India proudly serves the entire nation — 500+ cities, 28 states! We connect every corner of incredible India.";
  if (/recommend|suggest|advice|best option/.test(msg))
    return "💡 Happy to help you choose! Tell me more about your shipment (weight, destination, urgency) and I'll suggest the best delivery option for you.";
  if (/sorry|mistake|wrong|error/.test(msg))
    return "No worries at all! 😊 I'm here to help and every question is a good question. What would you like to know?";

  // Default
  return "That's a great question! 🤔 I may not have a specific answer for that, but I'm here to help with anything related to Mokariya Courier Service All India. You can also reach our expert team at support@mokariyacourier.in for specialized assistance. What else can I help you with?";
}

let msgId = 0;
const nextId = () => ++msgId;

const QUICK_REPLIES = [
  { label: "📦 Track Shipment", path: "/tracking" },
  { label: "🚚 Book Now", path: "/booking" },
  { label: "💰 Get Pricing", path: "/pricing" },
  { label: "📞 Contact Us", path: "/contact" },
];

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: nextId(),
      from: "bot",
      text: "Hi! 👋 I'm MCSA Assistant — your Personal AI for Mokariya Courier Service All India. I can answer ANY question — courier or general. How can I help you today?",
      time: getTime(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    setTimeout(
      () => endRef.current?.scrollIntoView({ behavior: "smooth" }),
      100,
    );
  };

  const sendMessage = (text?: string) => {
    const msgText = (text ?? input).trim();
    if (!msgText) return;
    setShowQuickReplies(false);
    setMessages((prev) => [
      ...prev,
      { id: nextId(), from: "user", text: msgText, time: getTime() },
    ]);
    setInput("");
    setTyping(true);
    scrollToBottom();
    setTimeout(
      () => {
        const response = getBotResponse(msgText);
        setTyping(false);
        setMessages((prev) => [
          ...prev,
          { id: nextId(), from: "bot", text: response, time: getTime() },
        ]);
        scrollToBottom();
      },
      700 + Math.random() * 400,
    );
  };

  const handleQuickReply = (path: string) => {
    setOpen(false);
    window.location.href = path;
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      data-ocid="chat.panel"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="w-[360px] h-[540px] bg-white rounded-2xl shadow-2xl border border-border flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-orange-600 px-4 py-3 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center border-2 border-white/40">
                  <span className="text-white font-bold text-xs">AI</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-tight">
                    MCSA Personal Assistant
                  </p>
                  <p className="text-white/70 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block" />
                    Online • Powered by Mokariya
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10"
                data-ocid="chat.close_button"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-3">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${
                      m.from === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    {m.from === "bot" && (
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <Bot className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          MCSA
                        </span>
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-line ${
                        m.from === "user"
                          ? "bg-primary text-white rounded-br-sm"
                          : "bg-muted text-foreground rounded-bl-sm"
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[10px] text-muted-foreground mt-0.5 px-1">
                      {m.time}
                    </span>
                  </div>
                ))}

                {/* Quick Reply Chips */}
                {showQuickReplies && messages.length === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-wrap gap-2 mt-2"
                  >
                    {QUICK_REPLIES.map((qr) => (
                      <button
                        key={qr.path}
                        type="button"
                        onClick={() => handleQuickReply(qr.path)}
                        className="text-xs px-3 py-1.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors font-medium"
                        data-ocid="chat.button"
                      >
                        {qr.label}
                      </button>
                    ))}
                  </motion.div>
                )}

                {typing && (
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-muted-foreground block"
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 0.5,
                            repeat: Number.POSITIVE_INFINITY,
                            delay: i * 0.15,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-3 border-t border-border flex gap-2 flex-shrink-0">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !typing && sendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 text-sm"
                data-ocid="chat.input"
                disabled={typing}
                maxLength={500}
              />
              <Button
                size="sm"
                onClick={() => sendMessage()}
                disabled={!input.trim() || typing}
                className="bg-primary text-white hover:bg-brand-orange-hover px-3"
                data-ocid="chat.submit_button"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button with pulse ring */}
      <div className="relative">
        {!open && (
          <span className="absolute inset-0 rounded-full bg-primary opacity-30 animate-ping" />
        )}
        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="relative w-14 h-14 rounded-full bg-primary text-white shadow-lg flex items-center justify-center hover:bg-brand-orange-hover transition-colors"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          data-ocid="chat.open_modal_button"
          aria-label="Open AI chat"
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X className="w-6 h-6" />
              </motion.span>
            ) : (
              <motion.span
                key="ai"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                className="flex items-center justify-center"
              >
                <Zap className="w-6 h-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
