import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, LoaderCircle, UserRound } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const { signup, isLoading, error } = useAuthStore();

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const success = await signup(name, email, password);
    if (success) {
      navigate({ to: "/login" });
    }
  }

  function togglePasswordVisibility() {
    setShowPassword((prev) => !prev);
  }

  return (
    <section className="flex flex-col gap-8 w-full max-w-md mx-auto px-4 sm:px-0">
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="flex size-20 shrink-0 items-center justify-center rounded-full border border-purple-400/40 bg-gradient-to-br from-purple-600/35 to-slate-900 text-purple-200 shadow-[0_0_35px_rgba(168,85,247,0.18)] ring-4 ring-purple-500/10">
          <UserRound className="size-9" strokeWidth={1.7} aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-gray-100">Create Account</h1>
          <p className="text-gray-400">Sign up to start tracking your expenses</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div className="px-4 py-3 bg-red-900/20 border border-red-700 rounded-sm text-red-400">
            {" "}
            {error}
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            id="name"
            required
            disabled={isLoading}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-sm text-gray-100 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            id="email"
            required
            disabled={isLoading}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-sm text-gray-100 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              required
              disabled={isLoading}
              value={password}
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-sm text-gray-100 focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              disabled={isLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          aria-busy={isLoading}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-purple-700 bg-purple-800 px-6 py-3 font-medium text-gray-100 transition-colors hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-80"
        >
          {isLoading && <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />}
          {isLoading ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <p className="text-center text-gray-400">
        Already have an account?{" "}
        <Link to="/login" className="text-purple-400 hover:text-purple-300 transition-colors">
          Login
        </Link>
      </p>
    </section>
  );
}
