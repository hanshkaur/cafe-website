import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  const hours = [
    ["Monday", "7:00 – 22:00"],
    ["Tuesday", "7:00 – 22:00"],
    ["Wednesday", "7:00 – 22:00"],
    ["Thursday", "7:00 – 22:00"],
    ["Friday", "7:00 – 22:00"],
    ["Saturday", "8:00 – 23:00"],
    ["Sunday", "8:00 – 21:00"],
  ];

  return (
    <div className="pt-32 pb-16">
      <section className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Contact</span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl">
              Drop by, or <span className="text-gradient-gold">drop a note</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              The kettle's always on. We'd love to hear from you.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="glass-card h-full rounded-2xl p-7">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-luxe shadow-gold">
                <MapPin className="h-5 w-5 text-espresso" />
              </div>
              <h2 className="mt-5 font-display text-2xl">Visit</h2>
              <p className="mt-2 text-muted-foreground">24 Maple Avenue, Old Town<br />Just off Garden Square</p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="glass-card h-full rounded-2xl p-7">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-luxe shadow-gold">
                <Phone className="h-5 w-5 text-espresso" />
              </div>
              <h2 className="mt-5 font-display text-2xl">Call</h2>
              <p className="mt-2 text-muted-foreground">+1 (415) 555-0188</p>
              <p className="mt-1 text-muted-foreground">
                <Mail className="mr-1.5 inline h-4 w-4 text-primary" />
                hello@velvetbean.cafe
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-card h-full rounded-2xl p-7">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-luxe shadow-gold">
                <Clock className="h-5 w-5 text-espresso" />
              </div>
              <h2 className="mt-5 font-display text-2xl">Hours</h2>
              <ul className="mt-3 space-y-1 text-sm">
                {hours.map(([d, t]) => (
                  <li key={d} className="flex justify-between">
                    <span className="text-foreground">{d}</span>
                    <span className="text-muted-foreground">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-10 overflow-hidden rounded-[2rem] border border-border/50 shadow-luxe">
            <iframe
              title="Velvet Bean Cafe location"
              src="https://www.google.com/maps?q=Maple+Avenue+Old+Town&output=embed"
              loading="lazy"
              className="h-[420px] w-full"
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-5">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Follow us</p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-12 w-12 place-items-center rounded-full border border-border/60 bg-card/40 text-foreground transition-all hover:scale-110 hover:border-primary/60 hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
