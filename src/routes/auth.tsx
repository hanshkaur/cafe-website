import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, User, Eye, EyeOff, Coffee, ArrowRight } from "lucide-react";
import { sendWelcomeEmail } from "@/lib/email";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

type Tab = "login" | "signup";

function AuthPage() {
  const [tab, setTab] = useState<Tab>("login");
  const [showPass, setShowPass] = useState(false);
  const [done, setDone] = useState(false);

  const [login, setLogin] = useState({ email: "", password: "" });
  const [signup, setSignup] = useState({ name: "", email: "", password: "" });

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    setDone(true);
    sendWelcomeEmail(login.email, login.email.split("@")[0], "login").catch((err) =>
      console.warn("Sign-in email failed:", err),
    );
  }

  function handleSignup(e: FormEvent) {
    e.preventDefault();
    setDone(true);
    sendWelcomeEmail(signup.email, signup.name, "signup").catch((err) =>
      console.warn("Welcome email failed:", err),
    );
  }

  const inputBase =
    "w-full rounded-xl border border-border/60 bg-background/50 py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary focus:bg-background";

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 pt-24 pb-16">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,oklch(0.78_0.13_75/0.12),transparent_70%)] blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-luxe shadow-gold">
            <Coffee className="h-7 w-7 text-espresso" strokeWidth={2.2} />
          </span>
          <div className="text-center">
            <h1 className="font-display text-3xl font-semibold">
              Velvet <span className="text-gradient-gold">Bean</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {tab === "login" ? "Welcome back. Your seat is waiting." : "Join us. Your first cup is on the house."}
            </p>
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-8 shadow-luxe">
          {/* Tab toggle */}
          <div className="mb-8 flex rounded-full border border-border/50 bg-background/40 p-1">
            {(["login", "signup"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setDone(false); setShowPass(false); }}
                className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition-all duration-300 ${
                  tab === t
                    ? "bg-gradient-luxe text-espresso shadow-gold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-8 text-center"
              >
                <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-gradient-luxe shadow-gold">
                  <Coffee className="h-7 w-7 text-espresso" strokeWidth={2.2} />
                </div>
                <h2 className="font-display text-2xl text-foreground">
                  {tab === "login" ? "Welcome back!" : "You're in!"}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {tab === "login"
                    ? "Great to see you again. Enjoy your visit."
                    : "Your account is ready. Come pull up a chair."}
                </p>
                <Link
                  to="/"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-luxe px-6 py-3 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.03]"
                >
                  Go to homepage <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ) : tab === "login" ? (
              <motion.form
                key="login"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleLogin}
                className="space-y-4"
              >
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                  <input
                    required
                    type="email"
                    placeholder="Email address"
                    value={login.email}
                    onChange={(e) => setLogin((f) => ({ ...f, email: e.target.value }))}
                    className={inputBase}
                  />
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                  <input
                    required
                    type={showPass ? "text" : "password"}
                    placeholder="Password"
                    value={login.password}
                    onChange={(e) => setLogin((f) => ({ ...f, password: e.target.value }))}
                    className={`${inputBase} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="flex cursor-pointer items-center gap-2 text-muted-foreground">
                    <input type="checkbox" className="accent-primary" />
                    Remember me
                  </label>
                  <button type="button" className="text-primary hover:underline">
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-full bg-gradient-luxe py-3.5 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Sign In
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  No account?{" "}
                  <button type="button" onClick={() => setTab("signup")} className="text-primary hover:underline">
                    Create one free
                  </button>
                </p>
              </motion.form>
            ) : (
              <motion.form
                key="signup"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSignup}
                className="space-y-4"
              >
                <div className="relative">
                  <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                  <input
                    required
                    type="text"
                    placeholder="Full name"
                    value={signup.name}
                    onChange={(e) => setSignup((f) => ({ ...f, name: e.target.value }))}
                    className={inputBase}
                  />
                </div>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                  <input
                    required
                    type="email"
                    placeholder="Email address"
                    value={signup.email}
                    onChange={(e) => setSignup((f) => ({ ...f, email: e.target.value }))}
                    className={inputBase}
                  />
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                  <input
                    required
                    type={showPass ? "text" : "password"}
                    placeholder="Create password"
                    minLength={8}
                    value={signup.password}
                    onChange={(e) => setSignup((f) => ({ ...f, password: e.target.value }))}
                    className={`${inputBase} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-[11px] text-muted-foreground">Minimum 8 characters.</p>

                <label className="flex cursor-pointer items-start gap-2 text-xs text-muted-foreground">
                  <input required type="checkbox" className="mt-0.5 accent-primary" />
                  I agree to the{" "}
                  <span className="text-primary hover:underline cursor-pointer">Terms of Service</span>{" "}
                  and{" "}
                  <span className="text-primary hover:underline cursor-pointer">Privacy Policy</span>
                </label>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-full bg-gradient-luxe py-3.5 text-sm font-semibold text-espresso shadow-gold transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Create Account
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  Already a member?{" "}
                  <button type="button" onClick={() => setTab("login")} className="text-primary hover:underline">
                    Sign in
                  </button>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          ← Back to{" "}
          <Link to="/" className="text-primary hover:underline">
            homepage
          </Link>
        </p>
      </div>
    </div>
  );
}
