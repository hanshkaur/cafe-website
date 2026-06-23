import { Link } from "@tanstack/react-router";
import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-24 border-t border-border/50 bg-card/40 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-luxe shadow-gold">
              <Coffee className="h-5 w-5 text-espresso" strokeWidth={2.2} />
            </span>
            <span className="font-display text-2xl font-semibold">
              Velvet <span className="text-gradient-gold">Bean</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Where every cup is crafted with care and every moment feels special.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Visit</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" />24 Maple Avenue, Old Town</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" />+1 (415) 555-0188</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-primary" />hello@velvetbean.cafe</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: "/menu", label: "Full Menu" },
              { to: "/gallery", label: "Gallery" },
              { to: "/reservation", label: "Reservations" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Hours</h4>
          <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
            <li>Mon – Fri · 7:00 – 22:00</li>
            <li>Saturday · 8:00 – 23:00</li>
            <li>Sunday · 8:00 – 21:00</li>
          </ul>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-border/60 bg-background/40 text-muted-foreground transition-all hover:scale-110 hover:border-primary/60 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Velvet Bean Cafe. Brewed with love.</p>
          <p>Crafted for coffee lovers, everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
