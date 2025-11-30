// app/auth/login/page.tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/contexts/AuthContext";
import { useToast } from "@/src/contexts/ToastContext";
import { PasswordInput } from "@/src/components/PasswordInput";
import { FormInput } from "@/src/components/FormInput";
// import { useAuth } from "@/contexts/AuthContext";
// import { useToast } from "@/contexts/ToastContext";
// import { FormInput } from "@/components/FormInput";
// import { PasswordInput } from "@/components/PasswordInput";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ email: form.email, password: form.password });
      addToast({
        type: "success",
        title: "Logged in",
        message: "Welcome back",
      });
      router.push("/");
    } catch (err: any) {
      addToast({
        type: "error",
        title: "Login failed",
        message: err?.response?.data?.detail || "Invalid credentials",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="w-full max-w-sm mx-auto px-6">
        <h1 className="text-2xl font-semibold mb-4">Sign in</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={onChange}
            required
          />
          <PasswordInput
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => onChange(e as any)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-neutral-900 text-white rounded"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="mt-4 text-sm">
          Don't have an account?{" "}
          <Link href="/auth/signup" className="text-blue-600">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}