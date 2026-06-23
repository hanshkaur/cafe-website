import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Coffee, Leaf, Sparkles } from "lucide-react";
import { getDishBySlug, slugify } from "@/data/menu";

export const Route = createFileRoute("/dish/$slug")({
  component: DishPage,
});

function DishPage() {
  const { slug } = Route.useParams();
  const found = getDishBySlug(slug);

  if (!found) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <Coffee className="h-10 w-10 text-primary" />
        <h1 className="mt-5 font-display text-3xl">Dish not found</h1>
        <p className="mt-2 text-muted-foreground">
          We couldn't find that item on our menu.
        </p>
        <Link
          to="/menu"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-luxe px-6 py-3 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.03]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to menu
        </Link>
      </div>
    );
  }

  const { item, category } = found;
  const related = category.items.filter((i) => i.name !== item.name).slice(0, 3);

  return (
    <div className="pt-28 pb-20">
      <section className="mx-auto max-w-6xl px-6">
        {/* Breadcrumb / back */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/menu" className="inline-flex items-center gap-1.5 transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Menu
          </Link>
          <span className="opacity-40">/</span>
          <span className="text-foreground/70">{category.label}</span>
        </div>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative overflow-hidden rounded-[2rem] shadow-luxe"
          >
            <div className="aspect-[4/5] w-full overflow-hidden">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-gradient-to-br from-primary/20 to-transparent font-display text-7xl text-primary/40">
                  {item.name.charAt(0)}
                </div>
              )}
            </div>
            {item.badge && (
              <span className="absolute left-5 top-5 rounded-full bg-gradient-luxe px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-espresso shadow-gold">
                {item.badge}
              </span>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              {category.label}
            </span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl">{item.name}</h1>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-3xl text-gradient-gold">{item.price}</span>
            </div>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted-foreground">
              {item.description}
            </p>

            {/* Highlights */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="glass-card rounded-2xl p-4 text-center">
                <Sparkles className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">Crafted</p>
                <p className="text-sm font-semibold text-foreground">Made to order</p>
              </div>
              <div className="glass-card rounded-2xl p-4 text-center">
                <Leaf className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">Sourced</p>
                <p className="text-sm font-semibold text-foreground">Fresh, in-house</p>
              </div>
              <div className="glass-card rounded-2xl p-4 text-center">
                <Coffee className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">Served</p>
                <p className="text-sm font-semibold text-foreground">All day</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/reservation"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-luxe px-7 py-3.5 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.03]"
              >
                Reserve a Table <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Back to full menu
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-3xl">
              More from <span className="text-gradient-gold">{category.label}</span>
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.name}
                  to="/dish/$slug"
                  params={{ slug: slugify(r.name) }}
                  className="group glass-card flex overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-gold"
                >
                  {r.image ? (
                    <div className="w-28 shrink-0 overflow-hidden">
                      <img
                        src={r.image}
                        alt={r.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  ) : (
                    <div className="grid w-20 shrink-0 place-items-center bg-gradient-to-br from-primary/20 to-transparent font-display text-2xl text-primary/40">
                      {r.name.charAt(0)}
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-center p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg text-foreground">{r.name}</h3>
                      <span className="font-display text-sm text-primary">{r.price}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {r.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
