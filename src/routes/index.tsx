import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Wifi, Snowflake, Sofa, Trees, Zap, Cookie, CalendarHeart,
  Sparkles, BatteryCharging, PawPrint, Star, MapPin, Clock, ArrowRight,
} from "lucide-react";
import heroImg from "@/assets/hero-cafe.jpg";
import aboutImg from "@/assets/about-barista.jpg";
import logoCup from "@/assets/logo-cup.jpg";
import { Reveal } from "@/components/reveal";
import { featuredItems, slugify } from "@/data/menu";

export const Route = createFileRoute("/")({
  component: Index,
});

const facilities = [
  { icon: Wifi, label: "Free Wi-Fi", text: "Fast, reliable, made for lingering." },
  { icon: Snowflake, label: "Air-Conditioned", text: "Always the perfect temperature." },
  { icon: Sofa, label: "Cozy Indoor Seating", text: "Velvet booths and warm lamps." },
  { icon: Trees, label: "Outdoor Terrace", text: "Garden-side tables under string lights." },
  { icon: Zap, label: "Quick Service", text: "Crafted with care, served promptly." },
  { icon: Cookie, label: "Fresh Bakery", text: "Baked in-house each morning." },
  { icon: CalendarHeart, label: "Private Events", text: "Book the back room for gatherings." },
  { icon: Sparkles, label: "Spotless Washrooms", text: "Spa-clean, always." },
  { icon: BatteryCharging, label: "Charging Points", text: "At every seat. Work happily." },
  { icon: PawPrint, label: "Pet Friendly", text: "Outdoor area welcomes your friends." },
];

const reviews = [
  {
    name: "Amelia R.",
    text: "The cappuccino is sublime, the room glows like a warm hug, and the staff remember your name on the second visit.",
    role: "Regular since 2022",
  },
  {
    name: "Daniel K.",
    text: "Velvet Bean is my favourite escape in the city. The cold brew is unmatched and the cheesecake — don't get me started.",
    role: "Food writer",
  },
  {
    name: "Priya S.",
    text: "Elegant without being stuffy. I bring every visiting friend here and they always want to come back.",
    role: "Designer",
  },
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt="Velvet Bean Cafe interior at golden hour"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/60 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-transparent to-background/40" />
        </div>

        {/* steam */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-1/3 flex justify-center gap-6 opacity-70">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="animate-steam block h-24 w-1 rounded-full bg-gradient-to-t from-transparent via-foreground/30 to-transparent blur-[2px]"
              style={{ animationDelay: `${i * 0.6}s` }}
            />
          ))}
        </div>

        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-16 w-16 overflow-hidden rounded-full shadow-gold ring-1 ring-primary/30">
                <img src={logoCup} alt="Velvet Bean Cafe logo" className="h-full w-full object-cover" />
              </span>
              <span className="font-display text-3xl font-semibold tracking-wide text-foreground">
                Velvet <span className="text-gradient-gold">Bean</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/40 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" /> Crafted since 2014
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="mt-6 font-display text-5xl font-medium leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
            >
              Welcome to <br />
              <span className="text-gradient-gold animate-shimmer">Velvet Bean Cafe</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              Where every cup is crafted with care and every moment feels special.
              Pull up a velvet chair, breathe in the espresso, and stay a while.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-luxe px-7 py-3.5 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.04]"
              >
                View Menu <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/reservation"
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/40 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-primary hover:bg-card/70"
              >
                Reserve a Table
              </Link>
              <a
                href="#featured"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                Order Now <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-14 flex flex-wrap gap-8 text-sm text-muted-foreground"
            >
              <div>
                <div className="font-display text-3xl text-primary">12k+</div>
                <div>Cups poured weekly</div>
              </div>
              <div>
                <div className="font-display text-3xl text-primary">4.9★</div>
                <div>From 2,400+ guests</div>
              </div>
              <div>
                <div className="font-display text-3xl text-primary">10 yrs</div>
                <div>Of slow-crafted coffee</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-luxe opacity-30 blur-2xl" />
              <img
                src={aboutImg}
                alt="Barista pouring latte art"
                loading="lazy"
                width={1280}
                height={1280}
                className="relative w-full rounded-[2rem] object-cover shadow-luxe"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Our Story</span>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                A cozy corner for <span className="text-gradient-gold">coffee lovers</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Velvet Bean began as a small dream and a single espresso machine. A decade
                later, we're still pouring with the same patience — sourcing single-origin
                beans, baking pastries before sunrise, and welcoming each guest like an
                old friend.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Everything we serve is made fresh, in-house, and with hospitality at the
                heart of it. Come for the coffee. Stay because it feels like home, only
                a little more golden.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { k: "Single-origin", v: "beans" },
                  { k: "Baked daily", v: "in-house" },
                  { k: "Warm", v: "hospitality" },
                ].map((s) => (
                  <div key={s.k} className="glass-card rounded-2xl p-4">
                    <div className="font-display text-lg text-primary">{s.k}</div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Facilities</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">
                Designed for <span className="text-gradient-gold">your comfort</span>
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {facilities.map((f, i) => (
              <Reveal key={f.label} delay={(i % 5) * 0.05}>
                <div className="group glass-card h-full rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-gold">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-luxe shadow-gold">
                    <f.icon className="h-5 w-5 text-espresso" />
                  </div>
                  <h3 className="mt-5 font-display text-xl text-foreground">{f.label}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED MENU */}
      <section id="featured" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
            <Reveal>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Featured</span>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl">
                  Tastes the room is <span className="text-gradient-gold">raving about</span>
                </h2>
              </div>
            </Reveal>
            <Link to="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3">
              See full menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredItems.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.07}>
                <Link
                  to="/dish/$slug"
                  params={{ slug: slugify(item.name) }}
                  className="group glass-card block h-full overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-luxe"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                    {item.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-gradient-luxe px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-espresso shadow-gold">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl text-foreground">{item.name}</h3>
                      <span className="font-display text-lg text-primary">{item.price}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Guests Say</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">
                Loved by <span className="text-gradient-gold">regulars & wanderers</span>
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08}>
                <figure className="glass-card flex h-full flex-col rounded-2xl p-7">
                  <div className="flex gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-foreground">
                    "{r.text}"
                  </blockquote>
                  <figcaption className="mt-6 border-t border-border/40 pt-4">
                    <div className="font-semibold text-foreground">{r.name}</div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOURS + LOCATION */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-10 sm:p-14">
              <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-gradient-luxe opacity-20 blur-3xl" />
              <div className="grid gap-10 md:grid-cols-2 md:items-center">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Visit Us</span>
                  <h2 className="mt-3 font-display text-4xl sm:text-5xl">
                    Come find your <span className="text-gradient-gold">favourite seat</span>
                  </h2>
                  <div className="mt-8 space-y-5 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <div className="font-semibold text-foreground">24 Maple Avenue, Old Town</div>
                        <div className="text-muted-foreground">Just off Garden Square</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <div className="font-semibold text-foreground">Open every day</div>
                        <div className="text-muted-foreground">Mon–Fri 7–22 · Sat 8–23 · Sun 8–21</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-luxe px-6 py-3 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.03]">
                      Get Directions <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link to="/reservation" className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-foreground hover:border-primary">
                      Book a Table
                    </Link>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
                    <div key={d} className="flex items-center justify-between rounded-xl bg-background/40 px-4 py-3 text-sm">
                      <span className="font-semibold text-foreground">{d}</span>
                      <span className="text-muted-foreground">{i < 5 ? "7:00 – 22:00" : i === 5 ? "8:00 – 23:00" : "8:00 – 21:00"}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
