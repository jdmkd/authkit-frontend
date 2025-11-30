// app/auth/signup/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
// import { useAuth } from "@/contexts/AuthContext";
// import { useToast } from "@/contexts/ToastContext";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/contexts/AuthContext";
import { useToast } from "@/src/contexts/ToastContext";
import { FormInput } from "@/src/components/FormInput";
import { PasswordInput } from "@/src/components/PasswordInput";
// import { FormInput } from "@/components/FormInput";
// import { PasswordInput } from "@/components/PasswordInput";

export default function SignupPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((s) => ({
      ...s,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      addToast({
        type: "error",
        title: "Validation error",
        message: "Passwords do not match",
      });
      return;
    }
    if (!formData.acceptTerms) {
      addToast({
        type: "error",
        title: "Validation error",
        message: "Accept terms",
      });
      return;
    }

    setIsLoading(true);
    try {
      await register({
        email: formData.email,
        password: formData.password,
        confirm_password: formData.confirmPassword,
        full_name: formData.fullName,
        username: formData.username,
        // phone: "", //
      });
      addToast({
        type: "success",
        title: "Registered",
        message: "Please verify your email",
      });
      router.push("/auth/login");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message || err?.message || "Registration failed";
      addToast({ type: "error", title: "Registration failed", message: msg });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 flex items-center justify-center py-12">
      <div className="w-full max-w-sm mx-auto px-6">
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-4">
            <div className="flex items-center gap-3 justify-center">
              <div className="w-8 h-8 bg-neutral-900 dark:bg-white rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white dark:text-neutral-900" />
              </div>
              <span className="text-xl font-semibold text-neutral-900 dark:text-white">
                AuthKit
              </span>
            </div>
          </Link>
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-1">
            Create your account
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm">
            Join and start using AuthKit
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <FormInput
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <FormInput
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <FormInput
              name="email"
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <PasswordInput
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <PasswordInput
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <label className="flex items-start">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={onChange}
                className="rounded border-neutral-300 dark:border-neutral-600 text-neutral-900 dark:text-white focus:ring-neutral-900 dark:focus:ring-white mt-1"
                required
              />
              <span className="ml-2 text-sm text-neutral-600 dark:text-neutral-400">
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-neutral-900 dark:text-white hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-neutral-900 dark:text-white hover:underline"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg font-medium hover:bg-neutral-800 dark:hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </button>

          <div className="text-center">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-neutral-900 dark:text-white hover:underline font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </form>

        <div className="text-center mt-8">
          <Link
            href="/"
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors inline-flex items-center gap-1"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}