import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { menu, slugify } from "@/data/menu";
import { Reveal } from "@/components/reveal";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/menu")({
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState(menu[0].id);
  const cat = menu.find((c) => c.id === active)!;

  return (
    <div className="pt-32 pb-16">
      <section className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Our Menu</span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl">
              Crafted, course by <span className="text-gradient-gold">course</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              Everything we serve is made fresh, in-house, with the best ingredients we can find.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 -mx-6 overflow-x-auto px-6">
          <div className="mx-auto flex w-max gap-2 rounded-full border border-border/50 bg-card/40 p-1.5 backdrop-blur-xl">
            {menu.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active === c.id
                    ? "bg-gradient-luxe text-espresso shadow-gold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14"
          >
            <div className="mb-10 text-center">
              <h2 className="font-display text-4xl">{cat.label}</h2>
              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-muted-foreground">{cat.blurb}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item) => (
                <Link
                  key={item.name}
                  to="/dish/$slug"
                  params={{ slug: slugify(item.name) }}
                  className="group glass-card flex h-full overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-gold"
                >
                  {item.image ? (
                    <div className="relative w-32 shrink-0 overflow-hidden sm:w-40">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  ) : (
                    <div className="relative w-20 shrink-0 bg-gradient-to-br from-primary/20 to-transparent sm:w-24">
                      <div className="absolute inset-0 grid place-items-center font-display text-3xl text-primary/40">
                        {item.name.charAt(0)}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl text-foreground">{item.name}</h3>
                      <span className="font-display text-lg text-primary">{item.price}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    {item.badge && (
                      <span className="mt-3 inline-flex w-fit rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <Reveal>
          <div className="mt-20 text-center">
            <p className="text-muted-foreground">Ready to make it your table?</p>
            <Link
              to="/reservation"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-luxe px-7 py-3.5 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.03]"
            >
              Reserve a Table <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
