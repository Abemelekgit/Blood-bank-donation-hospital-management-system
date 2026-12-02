"use client";
import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams, useRouter } from "next/navigation";

export default function LoginPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const callbackUrl = params.get("callbackUrl") ?? "/";
  const hasCallback = params.has("callbackUrl");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn("credentials", { email, password, redirect: false, callbackUrl });
    setLoading(false);
    if (res?.error) {
      setError("Invalid email or password");
    } else if (res?.ok) {
      // Fetch the updated session directly from the API to avoid stale cache
      const sessionRes = await fetch("/api/auth/session");
      const session = (await sessionRes.json().catch(() => ({}))) as {
        user?: { role?: string };
      };
      const role = session.user?.role;
      const isStaff = role === "ADMIN" || role === "NURSE" || role === "DOCTOR";
  if ((!hasCallback || callbackUrl === "/") && isStaff) router.push("/admin/panel");
      else router.push(res.url ?? callbackUrl);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Calm, high-contrast clinical background */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-950 via-slate-950 to-slate-900">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-rose-500/25 blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-400/15 blur-3xl opacity-60 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Glassmorphic card container */}
        <div className="rounded-3xl border border-white/15 bg-slate-950/55 p-10 shadow-2xl shadow-rose-950/30 backdrop-blur-2xl">
          {/* Header section */}
          <div className="text-center mb-10">
            <div className="inline-block mb-6 rounded-full border border-rose-300/30 bg-rose-500/15 p-4 shadow-lg shadow-rose-950/20">
              <svg className="w-8 h-8 text-rose-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </div>
            <h1 className="text-4xl font-black text-white mb-3 tracking-tight">
              <span className="inline-flex items-center bg-gradient-to-r from-white via-rose-100 to-orange-100 bg-clip-text text-transparent">
                Staff Portal
                <span className="ml-3 rounded-md bg-rose-400/15 px-2 py-1 text-xs font-semibold text-rose-100">
                  v0.23
                </span>
              </span>
            </h1>
            <p className="font-medium text-slate-300">
              Authorized medical professionals only
            </p>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label className="mb-3 block text-sm font-bold text-white">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="staff@bloodline.et"
                className="w-full rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 text-white placeholder:text-slate-400 backdrop-blur-sm transition-all duration-300 focus:border-rose-300/60 focus:outline-none focus:ring-2 focus:ring-rose-400/70"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="mb-3 block text-sm font-bold text-white">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 text-white placeholder:text-slate-400 backdrop-blur-sm transition-all duration-300 focus:border-rose-300/60 focus:outline-none focus:ring-2 focus:ring-rose-400/70"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/50 backdrop-blur-sm">
                <p className="text-red-200 text-sm font-medium flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              aria-label="Sign in to Staff Portal"
              disabled={loading}
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-rose-600 to-red-700 py-4 text-lg font-bold text-white shadow-lg shadow-rose-950/40 transition-all duration-300 hover:-translate-y-1 hover:from-rose-500 hover:to-red-600 hover:shadow-2xl disabled:cursor-not-allowed disabled:from-rose-600/50 disabled:to-red-700/50"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-rose-300/20 to-orange-200/10 opacity-0 transition-opacity group-hover:opacity-100"></div>
              <span className="relative flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Signing in...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Sign In
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-slate-950/80 px-4 font-medium text-slate-400">
                Healthcare Professional?
              </span>
            </div>
          </div>

          {/* Info Message */}
          <div className="mt-8 rounded-xl border border-rose-200/15 bg-rose-500/10 p-4 backdrop-blur-sm">
            <p className="text-sm leading-relaxed text-slate-200">
              <span className="font-bold block mb-2">Demo Credentials:</span>
              Email: <code className="rounded bg-white/10 px-2 py-1 font-mono text-rose-100">staff@bloodline.et</code>
              <br />
              Password: <code className="rounded bg-white/10 px-2 py-1 font-mono text-rose-100">instructor123</code>
            </p>
          </div>
        </div>

        {/* Footer text */}
        <p className="mt-8 text-center text-sm font-medium text-slate-300">
          Need to register as a donor?{" "}
          <a href="/register" className="font-bold text-rose-300 underline decoration-rose-300/50 underline-offset-4 transition-colors hover:text-rose-200">
            Visit registration
          </a>
        </p>
      </div>
    </div>
  );
}
