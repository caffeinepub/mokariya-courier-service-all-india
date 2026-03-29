import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Bot,
  MapPin,
  Package,
  Send,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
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
  if (/weather/.test(msg))
    return "🌤️ I don't have live weather data, but you can check weather.com or Google for current updates in your city!";
  if (/\b(time|what time is it)\b/.test(msg))
    return "⏰ I don't have the exact time, but you can check your device clock! (Hint: it's always a good time to book a shipment 😄)";
  if (/joke|funny|make me laugh/.test(msg))
    return "😄 Here's one for you:\n\nWhy did the package go to therapy?\nBecause it had too many 'FRAGILE' issues! 📦\n\nHope that made your day a little brighter!";
  if (/(\d+)\s*[+\-*/]\s*(\d+)/.test(msg)) {
    try {
      const expr = msg.match(/(\d+\s*[+\-*/]\s*\d+)/)?.[0];
      if (expr) {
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
  if (/drs|delivery run sheet|delivery sheet/.test(msg))
    return "📋 DRS (Delivery Run Sheet) is our delivery management tool for agents. Admins can create and manage DRS from the /drs page. Each DRS contains a list of shipments assigned to a delivery agent for the day.";
  return "That's a great question! 🤔 I may not have a specific answer for that, but I'm here to help with anything related to Mokariya Courier Service All India. You can also reach our expert team at support@mokariyacourier.in for specialized assistance. What else can I help you with?";
}

let msgId = 0;
const nextId = () => ++msgId;

const QUICK_REPLIES = [
  { label: "📦 Track Shipment", path: "/tracking" },
  { label: "🚚 Book Now", path: "/booking" },
  { label: "💰 Get Pricing", path: "/pricing" },
  { label: "⚡ Fast Service", path: "/fast-service" },
  { label: "📞 Contact Us", path: "/contact" },
];

const FEATURE_CARDS = [
  {
    icon: Package,
    title: "Shipment Tracking",
    desc: "Get real-time status of any shipment. Ask about your tracking number.",
  },
  {
    icon: Zap,
    title: "Booking Help",
    desc: "Guidance on how to book, required details, and delivery types.",
  },
  {
    icon: TrendingUp,
    title: "Pricing Info",
    desc: "Instant estimates for express, standard, and freight deliveries.",
  },
  {
    icon: MapPin,
    title: "Delivery Status",
    desc: "Understand delivery stages: Pending, In Transit, Out for Delivery.",
  },
  {
    icon: Star,
    title: "General Questions",
    desc: "Ask anything — jokes, math, greetings, or courier policies.",
  },
  {
    icon: Bot,
    title: "24/7 Available",
    desc: "Always online, always ready. No wait times, instant answers.",
  },
];

export default function AIAssistant() {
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

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-saffron indian-pattern relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0A0A]/80" />
        <div className="relative container mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 border-2 border-primary mb-4">
              <Bot className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-3">
              MCSA <span className="text-primary">AI Assistant</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-brand-saffron via-brand-gold to-brand-saffron mx-auto mb-4 rounded-full" />
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Your personal AI for Mokariya Courier Service All India. Ask me
              anything about shipments, booking, pricing, or general questions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Feature Cards */}
          <div className="lg:col-span-2 space-y-4">
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest block mb-2">
              Capabilities
            </span>
            <h2 className="text-xl font-display font-bold text-foreground mb-4">
              <span className="text-primary">What I can</span> help with
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {FEATURE_CARDS.map((card) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-[#0A0A0A] border border-orange-900/40 rounded-xl p-4 flex items-start gap-3 hover:border-primary/60 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <card.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">
                      {card.title}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <div
              className="bg-white rounded-2xl shadow-card border border-border overflow-hidden flex flex-col"
              style={{ height: "600px" }}
            >
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-[#0A0A0A] to-orange-950 px-5 py-4 flex items-center gap-3 flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center border-2 border-orange-400">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <div>
                  <p className="text-white font-bold text-base">
                    MCSA Personal Assistant
                  </p>
                  <p className="text-orange-300 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                    Online • Powered by Mokariya
                  </p>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}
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
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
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

                  {showQuickReplies && messages.length === 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-wrap gap-2 mt-2"
                    >
                      {QUICK_REPLIES.map((qr) => (
                        <a
                          key={qr.path}
                          href={qr.path}
                          className="text-xs px-3 py-1.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors font-medium"
                          data-ocid="ai-assistant.button"
                        >
                          {qr.label}
                        </a>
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
              <div className="p-4 border-t border-border flex gap-2 flex-shrink-0">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && !typing && sendMessage()
                  }
                  placeholder="Ask me anything about Mokariya Courier..."
                  className="flex-1 text-sm"
                  data-ocid="ai-assistant.input"
                  disabled={typing}
                  maxLength={500}
                />
                <Button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || typing}
                  className="bg-primary text-white hover:bg-brand-orange-hover px-4"
                  data-ocid="ai-assistant.submit_button"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
