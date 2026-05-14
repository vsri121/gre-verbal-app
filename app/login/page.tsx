"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please enter both fields.");
      return;
    }
    setIsLoggingIn(true);
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-paper">
      {/* Masthead */}
      <div className="w-full max-w-sm text-center mb-12 animate-editorial-in">
        <div className="mb-6">
          <div className="editorial-rule-heavy mx-auto w-16 mb-4" />
          <h1 className="font-serif text-4xl font-light tracking-tight text-ink leading-tight">
            GRE Verbal
          </h1>
          <p className="font-serif text-lg italic text-ink-faint mt-1">
            A Linguistic Workspace
          </p>
          <div className="editorial-rule mx-auto w-32 mt-4" />
        </div>
      </div>

      {/* Login form */}
      <div className="w-full max-w-sm animate-editorial-in" style={{ animationDelay: "0.15s" }}>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs font-medium uppercase tracking-widest text-ink-light">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 bg-transparent border-0 border-b border-rule rounded-none px-0 text-ink placeholder:text-ink-faint/50 focus-visible:ring-0 focus-visible:border-ink transition-colors font-light"
              autoComplete="email"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-xs font-medium uppercase tracking-widest text-ink-light">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 bg-transparent border-0 border-b border-rule rounded-none px-0 text-ink placeholder:text-ink-faint/50 focus-visible:ring-0 focus-visible:border-ink transition-colors font-light"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
          )}

          <Button
            type="submit"
            className="w-full h-11 mt-2 bg-ink text-paper hover:bg-ink/90 rounded-sm font-medium text-sm tracking-wide uppercase transition-colors"
            disabled={isLoggingIn}
          >
            {isLoggingIn ? "Signing in…" : "Enter"}
          </Button>
        </form>

        <p className="text-[11px] text-ink-faint text-center mt-8 font-light">
          Demo mode — any email & password will work.
        </p>
      </div>

      {/* Footer */}
      <div className="mt-16 text-center animate-editorial-in" style={{ animationDelay: "0.3s" }}>
        <p className="text-[10px] uppercase tracking-[0.2em] text-ink-faint">
          est. 2025 · powered by language
        </p>
      </div>
    </div>
  );
}
