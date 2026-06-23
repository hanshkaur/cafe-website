import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Clock, Users, User, Phone, Mail, MessageSquare, Check, Loader2, AlertCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { submitReservation } from "@/lib/airtable";
import { sendReservationEmail } from "@/lib/email";

export const Route = createFileRoute("/reservation")({
  component: ReservationPage,
});

type Form = {
  name: string; phone: string; email: string;
  date: string; time: string; guests: string; request: string;
};

const empty: Form = { name: "", phone: "", email: "", date: "", time: "", guests: "2", request: "" };

function ReservationPage() {
  const [form, setForm] = useState<Form>(empty);
  const [done, setDone] = useState<Form | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof Form>(k: K, v: Form[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitReservation(form);
      // Fire the confirmation email; don't block the booking if it fails.
      sendReservationEmail(form).catch((e) =>
        console.warn("Confirmation email failed:", e),
      );
      setDone(form);
      setForm(empty);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong saving your reservation. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputBase =
    "w-full rounded-xl border border-border/60 bg-background/50 px-11 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus:bg-background";

  return (
    <div className="pt-32 pb-16">
      <section className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Reservations</span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl">
              Save your <span className="text-gradient-gold">favourite seat</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              Tell us when you'd like to visit. We'll have everything ready — and a smile waiting.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-card mt-14 rounded-[2rem] p-6 sm:p-10 md:p-14 shadow-luxe">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-luxe shadow-gold">
                    <Check className="h-8 w-8 text-espresso" strokeWidth={3} />
                  </div>
                  <h2 className="mt-6 font-display text-3xl sm:text-4xl">
                    Reservation received, {done.name.split(" ")[0]}!
                  </h2>
                  <p className="mt-4 text-muted-foreground">
                    We've saved a table for <span className="font-semibold text-primary">{done.guests}</span> on{" "}
                    <span className="font-semibold text-primary">{done.date}</span> at{" "}
                    <span className="font-semibold text-primary">{done.time}</span>.
                    A confirmation will arrive at <span className="text-primary">{done.email}</span> shortly.
                  </p>
                  <button
                    onClick={() => setDone(null)}
                    className="mt-8 inline-flex items-center rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-foreground hover:border-primary"
                  >
                    Make another booking
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <Field icon={User} label="Full Name">
                    <input required value={form.name} onChange={(e) => update("name", e.target.value)} className={inputBase} placeholder="Jane Doe" />
                  </Field>
                  <Field icon={Phone} label="Phone">
                    <input required type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputBase} placeholder="+1 (415) 555-0100" />
                  </Field>
                  <Field icon={Mail} label="Email" full>
                    <input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputBase} placeholder="you@example.com" />
                  </Field>
                  <Field icon={Calendar} label="Date">
                    <input required type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className={inputBase} />
                  </Field>
                  <Field icon={Clock} label="Time">
                    <input required type="time" value={form.time} onChange={(e) => update("time", e.target.value)} className={inputBase} />
                  </Field>
                  <Field icon={Users} label="Guests">
                    <select required value={form.guests} onChange={(e) => update("guests", e.target.value)} className={inputBase}>
                      {[1,2,3,4,5,6,7,8,"9+"].map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
                    </select>
                  </Field>
                  <Field icon={MessageSquare} label="Special Request" full>
                    <textarea rows={3} value={form.request} onChange={(e) => update("request", e.target.value)} className={`${inputBase} resize-none py-3`} placeholder="Window seat, birthday, allergies…" />
                  </Field>
                  <div className="mt-2 sm:col-span-2">
                    {error && (
                      <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-luxe px-7 py-4 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                        </>
                      ) : (
                        "Confirm Reservation"
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function Field({
  icon: Icon, label, children, full,
}: { icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
        {children}
      </div>
    </label>
  );
}
