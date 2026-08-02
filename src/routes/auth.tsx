import { createFileRoute, useNavigate, useSearch, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/folak/ui";
import { ArrowRight, Mail, Lock, User as UserIcon } from "lucide-react";

const searchSchema = z.object({ redirect: z.string().optional() });

export const Route = createFileRoute("/auth")({
  validateSearch: searchSchema,
  component: Auth,
  head: () => ({
    meta: [
      { title: "Sign in — Folak" },
      { name: "description", content: "Sign in to Folak to order premium Nigerian meals, save favourites and track deliveries." },
      { property: "og:title", content: "Sign in — Folak" },
      { property: "og:description", content: "Access your Folak account." },
    ],
  }),
});

function Auth() {
  const nav = useNavigate();
  const { redirect } = useSearch({ from: "/auth" });
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      if (s?.user) nav({ to: (redirect as any) || "/catering", replace: true });
    });
    return () => data.subscription.unsubscribe();
  }, [nav, redirect]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setNotice(null); setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: name || email.split("@")[0] },
          },
        });
        if (error) throw error;
        setNotice("Check your inbox to confirm your email.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong");
    } finally { setBusy(false); }
  }

  async function handleGoogle() {
    setError(null);
    try {
      await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    } catch (err: any) {
      setError(err?.message ?? "Google sign-in failed");
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-[1fr_1.1fr]">
      <aside className="hidden lg:block relative overflow-hidden gradient-noir text-cream">
        <div className="absolute inset-0 opacity-90" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, oklch(0.72 0.15 68 / 0.35), transparent 55%), radial-gradient(circle at 70% 70%, oklch(0.62 0.13 155 / 0.2), transparent 50%)" }}/>
        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid size-10 place-items-center rounded-2xl gradient-gold shadow-gold">
              <span className="font-display text-lg font-semibold text-primary-foreground">f</span>
            </div>
            <span className="font-display text-2xl font-semibold">Folak</span>
          </Link>
          <div>
            <div className="text-xs uppercase tracking-widest text-cream/50">Premium Nigerian, homemade</div>
            <h1 className="mt-4 font-display text-5xl leading-tight">The kitchen is warm.<br/>Your table's ready.</h1>
            <p className="mt-6 max-w-md text-cream/70">Sign in to reorder favourites in one tap, track every delivery live, and unlock Folak Rewards.</p>
          </div>
          <div className="text-xs text-cream/50">© {new Date().getFullYear()} Folak Foods Ltd</div>
        </div>
      </aside>

      <main className="flex items-center justify-center p-6 md:p-12 bg-background">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="grid size-9 place-items-center rounded-2xl gradient-gold shadow-gold">
              <span className="font-display text-lg font-semibold text-primary-foreground">f</span>
            </div>
            <span className="font-display text-xl font-semibold">Folak</span>
          </div>

          <div className="inline-flex items-center rounded-full bg-secondary p-1 text-sm">
            {(["signin","signup"] as const).map(m => (
              <button key={m} onClick={() => setMode(m)}
                className={`rounded-full px-4 py-1.5 font-medium transition-all ${mode===m ? "bg-background text-foreground shadow-soft" : "text-muted-foreground"}`}>
                {m === "signin" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          <h2 className="mt-6 font-display text-4xl">{mode === "signin" ? "Welcome back." : "Join Folak."}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "signin" ? "Sign in to reorder, save meals and track deliveries." : "Create your account in seconds — no card required."}
          </p>

          <button onClick={handleGoogle}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary">
            <svg className="size-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.75h3.57c2.08-1.92 3.28-4.74 3.28-8.07z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.75c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.11c-.22-.66-.35-1.36-.35-2.11s.13-1.45.35-2.11V7.05H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.95l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84C6.71 7.29 9.14 5.38 12 5.38z"/></svg>
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border"/> OR <div className="h-px flex-1 bg-border"/>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === "signup" && (
              <Field icon={UserIcon} type="text" placeholder="Full name" value={name} onChange={setName} />
            )}
            <Field icon={Mail} type="email" placeholder="you@email.com" value={email} onChange={setEmail} required />
            <Field icon={Lock} type="password" placeholder="Password" value={password} onChange={setPassword} required />

            {error && <div className="rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</div>}
            {notice && <div className="rounded-xl bg-success/10 px-3 py-2 text-xs text-success">{notice}</div>}

            <Button type="submit" size="lg" className="w-full" disabled={busy} icon={ArrowRight}>
              {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            By continuing, you agree to Folak's Terms and Privacy Policy.
          </p>
        </div>
      </main>
    </div>
  );
}

function Field({ icon: Icon, value, onChange, ...rest }: any) {
  return (
    <label className="flex h-12 items-center gap-3 rounded-2xl border border-border bg-card px-4 focus-within:border-primary transition-colors">
      <Icon className="size-4 text-muted-foreground"/>
      <input {...rest} value={value} onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"/>
    </label>
  );
}
