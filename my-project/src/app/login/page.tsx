"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeSlash } from "@phosphor-icons/react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    let supabase;
    try {
      supabase = createClient();
    } catch {
      setError("Brak konfiguracji Supabase. Dodaj env vars w Vercel Dashboard.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError("Nieprawidłowy e-mail lub hasło.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#e8f0e8] flex flex-col px-4 py-8">
      <div className="flex items-center gap-2 mb-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white">
            <ArrowLeft size={20} weight="bold" />
          </div>
          <span className="text-sm font-medium text-gray-700 bg-white/70 rounded-full px-3 py-1">
            Go Back
          </span>
        </Link>
      </div>

      <h1 className="text-4xl font-black text-gray-900 leading-tight mb-8">
        Welcome back,
        <br />
        Log in
      </h1>

      <form onSubmit={handleLogin} className="bg-[#dde9dd] rounded-3xl p-6 flex flex-col gap-4 mb-auto">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
            E-mail
          </label>
          <input
            type="email"
            placeholder="Your E-mail..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-white rounded-full px-5 py-3.5 text-sm outline-none text-gray-800 placeholder:text-gray-400 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Your Password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-white rounded-full px-5 py-3.5 pr-12 text-sm outline-none text-gray-800 placeholder:text-gray-400 shadow-sm"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {error && (
          <p className="text-red-600 text-sm text-center">{error}</p>
        )}

        <p className="text-center text-sm text-gray-500 mt-1 cursor-pointer hover:text-gray-700">
          Forgot your password?
        </p>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#3a8a3a] text-white rounded-full py-4 text-center font-bold text-base mt-2 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      <Link
        href="/register"
        className="fixed bottom-0 left-0 right-0 bg-[#3a8a3a] px-6 py-5 flex items-center justify-between"
      >
        <span className="text-white font-bold text-base">
          Don&apos;t have an account yet?
        </span>
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
          <ArrowRight size={20} weight="bold" className="text-white" />
        </div>
      </Link>
    </div>
  );
}
