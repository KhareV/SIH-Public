"use client";

import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import AnonAadhaarAuth from "../components/auth/AnonAadhaarAuth";

export default function AnonAuthPage() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useUser();

  useEffect(() => {
    // If not signed in with Clerk, redirect to sign-in
    if (isLoaded && !isSignedIn) {
      router.push("/sign-in");
    }
  }, [isSignedIn, isLoaded, router]);

  const handleAnonSuccess = () => {
    // After successful Anon Aadhaar verification, go to onboarding
    router.push("/onboarding");
  };

  const handleSkip = () => {
    // Allow skipping Anon Aadhaar for now
    router.push("/onboarding");
  };

  // Show loading while checking Clerk auth
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  // If not signed in, redirect will happen in useEffect
  if (!isSignedIn) {
    return null;
  }

  return <AnonAadhaarAuth onSuccess={handleAnonSuccess} onSkip={handleSkip} />;
}
