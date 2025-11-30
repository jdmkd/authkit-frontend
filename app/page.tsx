export default function Home() {
  return (
    <main className="min-h-screen  flex flex-col items-center justify-center px-6">
      {/* Hero */}
      <section className="max-w-3xl text-center space-y-6 py-20">
        <h1 className="text-5xl font-semibold tracking-tight text-white">
          Welcome to{" "}
          <span className="bg-clip-text text-blue-600 underline">AuthKit</span>
        </h1>

        <p className="text-white text-lg leading-relaxed max-w-xl mx-auto">
          A modern, reusable authentication system built with clean
          architecture, seamless UI, and industry-standard best practices.
        </p>

        <div className="flex justify-center gap-4 pt-4">
          <a
            href="/auth/login"
            className="px-7 py-3 rounded-lg bg-black border border-white/20 text-white text-sm font-medium hover:bg-gray-900 transition"
          >
            Login
          </a>

          <a
            href="/auth/signup"
            className="px-7 py-3 rounded-lg text-white bg-blue-600 text-sm font-medium hover:bg-blue-700 transition"
          >
            Register
          </a>
        </div>
      </section>

      {/* Thin Divider */}
      <div className="h-px w-full max-w-3xl bg-gray-200"></div>

      {/* Feature Highlights (Minimal & clean) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 max-w-5xl w-full text-center">
        <div className="space-y-2">
          <h3 className="text-2xl font-medium text-white">Secure Auth</h3>
          <p className="text-lg text-gray-300">
            Modern login, registration, and password flows.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-medium text-white">Token Ready</h3>
          <p className="text-lg text-gray-300">
            Works with JWT, OAuth, sessions & refresh tokens.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-medium text-white">Reusable UI</h3>
          <p className="text-lg text-gray-300">
            Clean components usable in any project.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-100 text-sm pb-0">
        © {new Date().getFullYear()} AuthKit. All rights reserved.
      </footer>
    </main>
  );
}
