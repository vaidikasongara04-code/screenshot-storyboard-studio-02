import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { BrandLogo, DemoNotice } from "@/components/marketplace";
import { createDemoId, useDemoStore, type UserRole } from "@/lib/demo-store";

function destination(role: UserRole): "/maker" | "/customer" | "/admin" {
  if (role === "customer") return "/customer";
  if (role === "admin") return "/admin";
  return "/maker";
}

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const { setState } = useDemoStore();
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>("maker");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const nameValue = String(formData.get("name") ?? "").trim();
    const name = nameValue || email.split("@")[0]?.replace(/[._-]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Asha Verma";
    const confirmation = String(formData.get("confirmPassword") ?? "");

    if (password.length < 6) {
      setError("Use at least 6 characters for this demo password.");
      return;
    }
    if (isRegister && password !== confirmation) {
      setError("Those passwords don’t match yet.");
      return;
    }

    const user = { id: createDemoId("user"), name, email, role, status: "Active" as const };
    setState((prev) => ({
      ...prev,
      user,
      profile: role === "maker" ? { ...prev.profile, name } : prev.profile,
      users: prev.users.some((existing) => existing.email.toLowerCase() === email.toLowerCase())
        ? prev.users.map((existing) => existing.email.toLowerCase() === email.toLowerCase() ? { ...existing, name, role, status: "Active" } : existing)
        : [...prev.users, user],
    }));
    void navigate({ to: destination(role) });
  }

  return (
    <main className="auth-page">
      <section className="auth-story">
        <div className="auth-story__top"><BrandLogo light /><Link to="/" className="auth-back"><ArrowLeft size={15} /> Back home</Link></div>
        <div className="auth-story__content"><span className="auth-story__spark"><Sparkles size={17} /></span><span className="section-eyebrow">A place for what you can do</span><h1>Your skill.<br /><em>Your identity.<br />Your income.</em></h1><p>Meet the people who value the work you put into the world.</p><div className="auth-story__image"><img src="/kaushalkriti-makers.jpg" alt="Makers sharing their craft" width={1792} height={1008} loading="lazy" /><span>Good work deserves to be seen.</span></div></div>
        <span className="auth-story__footer">A women-first community, open to everyone with a skill to share.</span>
      </section>
      <section className="auth-form-side"><div className="auth-form-wrap"><BrandLogo /><span className="auth-form-eyebrow">{isRegister ? "Your next chapter starts here" : "A warm welcome back"}</span><h2>{isRegister ? "Join the community" : "Sign in to your space"}</h2><p>{isRegister ? "A few details, and you’re on your way." : "Pick up where your skills left off."}</p>
        <form className="auth-form" onSubmit={submit}>
          {isRegister && <label className="field-label">Your name<span className="field-with-icon"><UserRound size={17} /><input name="name" autoComplete="name" required minLength={2} placeholder="e.g. Asha Verma" /></span></label>}
          <label className="field-label">Email address<span className="field-with-icon"><Mail size={17} /><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></span></label>
          <label className="field-label">Password<span className="field-with-icon"><LockKeyhole size={17} /><input name="password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} required minLength={6} placeholder="At least 6 characters" /><button type="button" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((show) => !show)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
          {isRegister && <label className="field-label">Confirm password<span className="field-with-icon"><LockKeyhole size={17} /><input name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" required minLength={6} placeholder="Type it one more time" /></span></label>}
          <fieldset className="role-fieldset"><legend>I’m here as a…</legend><div className="role-options"><button type="button" className={`role-option${role === "maker" ? " is-selected" : ""}`} aria-pressed={role === "maker"} onClick={() => setRole("maker")}><span className="role-option__icon">✳</span><span><strong>Maker</strong><small>I want to share my skills</small></span></button><button type="button" className={`role-option${role === "customer" ? " is-selected" : ""}`} aria-pressed={role === "customer"} onClick={() => setRole("customer")}><span className="role-option__icon">⌂</span><span><strong>Customer</strong><small>I’m looking for something special</small></span></button></div></fieldset>
          {error && <p className="form-feedback" role="alert">{error}</p>}
          <Button type="submit" className="kk-button kk-button--primary kk-button--full kk-button--large">{isRegister ? "Create my demo account" : "Enter my demo space"} <ArrowRight size={16} /></Button>
        </form>
        <div className="auth-switch">{isRegister ? <>Already part of the community? <Link to="/login">Log in</Link></> : <>New to KaushalKriti? <Link to="/register">Create a demo account</Link></>}</div>
        <DemoNotice />
        <p className="auth-security-note">Prototype only: these demo details stay in this browser and are not secure authentication.</p>
      </div></section>
    </main>
  );
}