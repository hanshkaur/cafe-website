import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mic, MicOff, X, Volume2, Send, Bot } from "lucide-react";
import { menu } from "@/data/menu";

/** Minimal typings for the Web Speech API (not in lib.dom by default). */
type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: any) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: any) => void) | null;
};

type Msg = { role: "user" | "agent"; text: string };

const CAFE = {
  name: "Velvet Bean Cafe",
  address: "24 Maple Avenue, Old Town, just off Garden Square",
  phone: "+1 (415) 555-0188",
  email: "hello@velvetbean.cafe",
  hours:
    "We're open Monday to Friday 7am to 10pm, Saturday 8am to 11pm, and Sunday 8am to 9pm.",
  facilities:
    "free Wi-Fi, air conditioning, cozy indoor seating, an outdoor terrace, fresh in-house bakery, charging points at every seat, and we're pet friendly on the terrace",
};

const allItems = menu.flatMap((c) => c.items.map((i) => ({ ...i, category: c.label })));

/** Turn a café question into a spoken answer using the site's own data. */
function answer(raw: string): string {
  const q = raw.toLowerCase().trim();
  if (!q) return "Sorry, I didn't catch that. Could you say it again?";

  // Greetings
  if (/\b(hi|hello|hey|good morning|good evening)\b/.test(q))
    return `Hello, and welcome to ${CAFE.name}! You can ask me about our menu, prices, opening hours, location, or how to book a table.`;

  if (/\b(thank|thanks|cheers)\b/.test(q)) return "You're very welcome! Anything else I can help with?";

  // Hours (loose stems so "hours", "opening", "closing" all match)
  if (/hour|open|clos|timing|what time|when do you|when are you/.test(q))
    return CAFE.hours;

  // Location
  if (/\b(where|location|address|find you|located|directions)\b/.test(q))
    return `You'll find us at ${CAFE.address}.`;

  // Contact
  if (/\b(phone|call|contact|number|email|reach)\b/.test(q))
    return `You can call us on ${CAFE.phone}, or email ${CAFE.email}.`;

  // Reservation
  if (/\b(book|booking|reserve|reservation|table)\b/.test(q))
    return "You can book a table on our Reservations page — just tap 'Reserve' or 'Book a Table'. Tell us your name, date, time, and party size, and we'll save your seat.";

  // Facilities
  if (/\b(wifi|wi-fi|internet)\b/.test(q)) return "Yes, we offer fast, free Wi-Fi throughout the cafe.";
  if (/\b(pet|dog|animal)\b/.test(q)) return "Yes, we're pet friendly in our outdoor terrace area.";
  if (/\b(parking|outdoor|terrace|seating|charging|facilit|amenit|wheelchair|events)\b/.test(q))
    return `Our cafe offers ${CAFE.facilities}.`;

  // Recommendations / popular / signature
  if (/\b(recommend|popular|best|signature|favourite|favorite|special|suggest)\b/.test(q)) {
    const picks = allItems.filter((i) => i.badge).slice(0, 4);
    if (picks.length)
      return `A few guest favourites: ${picks
        .map((p) => `${p.name} at ${p.price}`)
        .join(", ")}. Would you like details on any of those?`;
  }

  // Price queries / specific item lookup
  const matched = allItems.find((i) => q.includes(i.name.toLowerCase()));
  if (matched) {
    if (/\b(how much|price|cost|expensive)\b/.test(q))
      return `${matched.name} is ${matched.price}.`;
    return `${matched.name} — ${matched.description} It's ${matched.price}, from our ${matched.category} menu.`;
  }

  // Category listing
  const cat = menu.find((c) => q.includes(c.label.toLowerCase()) || q.includes(c.id.replace("-", " ")));
  if (cat)
    return `On our ${cat.label} menu: ${cat.items.map((i) => i.name).join(", ")}. Ask me about any of them for the price.`;

  // General menu
  if (/\b(menu|serve|drink|coffee|food|eat|have)\b/.test(q))
    return `We serve ${menu
      .map((c) => c.label)
      .join(", ")}. Which would you like to hear about?`;

  // Fallback
  return "I'm not sure about that one — I can help with our menu, prices, hours, location, facilities, and bookings. For anything else, call us on " +
    CAFE.phone + ".";
}

export function VoiceAgent() {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "agent",
      text: "Hi! I'm the Velvet Bean assistant. Ask me about our menu, hours, location, or booking — by voice or text.",
    },
  ]);

  const recogRef = useRef<SpeechRecognitionLike | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SR) {
      const r: SpeechRecognitionLike = new SR();
      r.lang = "en-US";
      r.continuous = false;
      r.interimResults = false;
      r.onresult = (e: any) => {
        const transcript = e.results[0][0].transcript as string;
        handle(transcript);
      };
      r.onend = () => setListening(false);
      r.onerror = () => setListening(false);
      recogRef.current = r;
      setSupported(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Pick the most natural-sounding female English voice available.
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;

    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      const en = voices.filter((v) => v.lang?.toLowerCase().startsWith("en"));
      const pool = en.length ? en : voices;

      // Highest priority first: neural/natural female voices, then known female voices.
      const preferred = [
        "aria", "jenny", "emma", "libby", "sonia", "michelle", "natasha", "clara", "ava",
        "google uk english female", "google us english", "samantha", "zira", "susan", "fiona",
      ];
      const named = (kw: string) => pool.find((v) => v.name.toLowerCase().includes(kw));

      voiceRef.current =
        // prefer "natural"/"online" neural voices that are female
        pool.find(
          (v) =>
            /natural|online/i.test(v.name) &&
            /aria|jenny|emma|libby|sonia|michelle|natasha|clara|ava|female/i.test(v.name),
        ) ||
        preferred.map(named).find(Boolean) ||
        pool.find((v) => /female/i.test(v.name)) ||
        pool[0] ||
        null;
    };

    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voiceRef.current) u.voice = voiceRef.current;
    u.lang = voiceRef.current?.lang || "en-US";
    // Slightly slower + a touch higher pitch reads warmer and more human.
    u.rate = 0.95;
    u.pitch = 1.1;
    u.volume = 1;
    window.speechSynthesis.speak(u);
  }

  function handle(text: string) {
    const reply = answer(text);
    setMessages((m) => [...m, { role: "user", text }, { role: "agent", text: reply }]);
    speak(reply);
  }

  function toggleListen() {
    const r = recogRef.current;
    if (!r) return;
    if (listening) {
      r.stop();
      setListening(false);
    } else {
      window.speechSynthesis?.cancel();
      try {
        r.start();
        setListening(true);
      } catch {
        /* already started */
      }
    }
  }

  function onSend(e: React.FormEvent) {
    e.preventDefault();
    const t = input.trim();
    if (!t) return;
    setInput("");
    handle(t);
  }

  return (
    <>
      {/* Floating launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open voice assistant"
        className="fixed bottom-6 right-6 z-[60] grid h-14 w-14 place-items-center rounded-full bg-gradient-luxe text-espresso shadow-gold transition-transform hover:scale-110 active:scale-95"
      >
        {open ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card fixed bottom-24 right-6 z-[60] flex h-[30rem] w-[22rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-[1.75rem] shadow-luxe"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-border/50 bg-background/40 px-5 py-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-luxe shadow-gold">
                <Bot className="h-5 w-5 text-espresso" />
              </span>
              <div>
                <p className="font-display text-lg leading-none">Velvet Bean Assistant</p>
                <p className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {listening ? "Listening…" : "Ask me anything"}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-gradient-luxe text-espresso"
                        : "border border-border/50 bg-background/50 text-foreground"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick chips */}
            <div className="flex flex-wrap gap-1.5 px-4 pb-2">
              {["Opening hours", "Where are you?", "Recommend something", "Book a table"].map((c) => (
                <button
                  key={c}
                  onClick={() => handle(c)}
                  className="rounded-full border border-border/50 bg-background/40 px-3 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Input row */}
            <form onSubmit={onSend} className="flex items-center gap-2 border-t border-border/50 bg-background/40 px-3 py-3">
              {supported && (
                <button
                  type="button"
                  onClick={toggleListen}
                  aria-label={listening ? "Stop listening" : "Start voice input"}
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors ${
                    listening
                      ? "animate-pulse bg-gradient-luxe text-espresso shadow-gold"
                      : "border border-border/60 text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </button>
              )}
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={supported ? "Type or tap the mic…" : "Type your question…"}
                className="min-w-0 flex-1 rounded-full border border-border/60 bg-background/50 px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary"
              />
              <button
                type="submit"
                aria-label="Send"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-luxe text-espresso shadow-gold transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {!supported && (
              <p className="flex items-center justify-center gap-1.5 bg-background/40 pb-3 text-[10px] text-muted-foreground">
                <Volume2 className="h-3 w-3" /> Voice input needs Chrome or Edge — text works everywhere.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
