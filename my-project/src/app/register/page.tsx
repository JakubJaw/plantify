"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeSlash } from "@phosphor-icons/react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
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

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#e8f0e8] flex flex-col px-4 py-8 pb-24">
      <div className="flex items-center gap-2 mb-8">
        <Link href="/login" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white">
            <ArrowLeft size={20} weight="bold" />
          </div>
          <span className="text-sm font-medium text-gray-700 bg-white/70 rounded-full px-3 py-1">
            Go Back
          </span>
        </Link>
      </div>

      <h1 className="text-4xl font-black text-gray-900 leading-tight mb-8">
        Create your
        <br />
        account
      </h1>

      <form onSubmit={handleRegister} className="bg-[#dde9dd] rounded-3xl p-6 flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-white rounded-full px-5 py-3.5 text-sm outline-none text-gray-800 placeholder:text-gray-400 shadow-sm"
          />
        </div>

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
              placeholder="Min. 6 characters..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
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

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#3a8a3a] text-white rounded-full py-4 text-center font-bold text-base mt-2 disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#3a8a3a]">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
