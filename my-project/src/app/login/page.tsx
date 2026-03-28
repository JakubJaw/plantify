import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#e8f0e8] flex flex-col px-4 py-8">
      {/* Go Back */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white">
          <ArrowLeft size={20} weight="bold" />
        </div>
        <span className="text-sm font-medium text-gray-700 bg-white/70 rounded-full px-3 py-1">
          Go Back
        </span>
      </div>

      {/* Headline */}
      <h1 className="text-4xl font-black text-gray-900 leading-tight mb-8">
        Welcome back,{" "}
        <br />
        Log in
      </h1>

      {/* Form card */}
      <div className="bg-[#dde9dd] rounded-3xl p-6 flex flex-col gap-4 mb-auto">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
            E-mail
          </label>
          <input
            type="email"
            placeholder="Your E-mail..."
            className="w-full bg-white rounded-full px-5 py-3.5 text-sm outline-none text-gray-800 placeholder:text-gray-400 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
            Password
          </label>
          <input
            type="password"
            placeholder="Your Password..."
            className="w-full bg-white rounded-full px-5 py-3.5 text-sm outline-none text-gray-800 placeholder:text-gray-400 shadow-sm"
          />
        </div>

        <p className="text-center text-sm text-gray-500 mt-1">
          Forgot your password?
        </p>

        <Link
          href="/dashboard"
          className="w-full bg-[#3a8a3a] text-white rounded-full py-4 text-center font-bold text-base mt-2 block"
        >
          Log in
        </Link>
      </div>

      {/* Sign up banner */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#3a8a3a] px-6 py-5 flex items-center justify-between">
        <span className="text-white font-bold text-base">
          Don&apos;t have an account yet?
        </span>
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
          <ArrowRight size={20} weight="bold" className="text-white" />
        </div>
      </div>
    </div>
  );
}
