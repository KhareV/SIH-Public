"use client";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Join OushadhiChain
          </h1>
          <p className="text-slate-300 text-lg">
            Create your account to get started
          </p>
        </div>
        <SignUp
          routing="hash"
          signInUrl="/sign-in"
          afterSignUpUrl="/onboarding"
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "bg-slate-800/80 backdrop-blur-xl border border-blue-500/30 shadow-2xl",
              headerTitle: "text-white",
              headerSubtitle: "text-slate-300",
              socialButtonsBlockButton:
                "bg-slate-700/50 border-slate-600/50 text-white hover:bg-slate-600/50",
              formFieldLabel: "text-slate-300",
              formFieldInput: "bg-slate-700/50 border-slate-600/50 text-white",
              footerActionLink: "text-blue-400 hover:text-blue-300",
              formButtonPrimary: "bg-blue-600 hover:bg-blue-700 text-white",
            },
          }}
        />
      </div>
    </div>
  );
}
