import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import hero from "@/assets/hero-cafe.jpg";
import about from "@/assets/about-barista.jpg";
import coffee from "@/assets/menu-coffee.jpg";
import cold from "@/assets/menu-coldbrew.jpg";
import dessert from "@/assets/menu-dessert.jpg";
import toast from "@/assets/menu-toast.jpg";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
});

const photos: { src: string; alt: string; tall?: boolean; wide?: boolean }[] = [
  { src: hero, alt: "Cafe interior at golden hour", wide: true },
  { src: g1, alt: "Reading nook with leather armchair", tall: true },
  { src: coffee, alt: "Cappuccino with latte art" },
  { src: g2, alt: "Bakery display case" },
  { src: about, alt: "Barista pouring latte art", tall: true },
  { src: cold, alt: "Iced cold brew with cream swirl" },
  { src: g3, alt: "Outdoor terrace under string lights", wide: true },
  { src: dessert, alt: "Cheesecake with berry compote" },
  { src: toast, alt: "Avocado toast with poached egg" },
  { src: g4, alt: "Hands warming around a latte" },
];

function GalleryPage() {
  return (
    <div className="pt-32 pb-16">
      <section className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Gallery</span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl">
              A few <span className="text-gradient-gold">golden moments</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              Soft light, slow mornings, and the little details we love.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[220px]">
          {photos.map((p, i) => (
            <Reveal key={i} delay={(i % 4) * 0.05} className={`${p.tall ? "row-span-2" : ""} ${p.wide ? "col-span-2" : ""}`}>
              <figure className="group relative h-full w-full overflow-hidden rounded-2xl shadow-luxe">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute bottom-0 left-0 right-0 translate-y-3 p-4 text-sm font-medium text-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {p.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
