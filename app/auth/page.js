"use client";
// import { useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function AuthPage() {
  // const router = useRouter();
  // const searchParams = useSearchParams();

  // Get mode from URL params (login or signup)
  // const mode = searchParams.get("mode") || "login";

  // useEffect(() => {
  //   if (typeof window === "undefined") {
  //     return;
  //   }

  //   const token = localStorage.getItem("auth_token");
  //   if (token) {
  //     router.push("/dashboard");
  //     return;
  //   }

  //   if (mode === "signup") {
  //     router.replace("/auth/signup");
  //   } else {
  //     router.replace("/auth/login");
  //   }
  // }, [router, mode]);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 flex items-center justify-center">
      <div className="w-full max-w-sm mx-auto px-6 text-center">
        {/* Header */}
        <div className="mb-8">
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

          <h1 className="text-lg text-neutral-600 dark:text-neutral-400">
            Redirecting to authentication...
          </h1>
        </div>

        {/* Loading Spinner */}
        <div className="flex justify-center mb-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neutral-900 dark:border-white"></div>
        </div>

        {/* Manual Links */}
        <div className="space-y-3">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Or choose manually:
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-sm text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="px-4 py-2 text-sm bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-100 rounded-lg transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Back to Home */}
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
