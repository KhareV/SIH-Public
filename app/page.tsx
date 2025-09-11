"use client";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAnonAadhaar } from "@anon-aadhaar/react";
import HomePage from "./pages/index";

export default function Home() {
  const { user, isLoaded } = useUser();
  const [anonAadhaar] = useAnonAadhaar();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && user) {
      // Check if user has completed onboarding and Anon Aadhaar verification
      const hasCompletedOnboarding = user.unsafeMetadata?.onboardingCompleted;
      const hasAnonAuth = anonAadhaar?.status === "logged-in";

      // Only redirect if user has completed the full flow
      if (hasCompletedOnboarding && hasAnonAuth) {
        // User has completed everything, they can stay on home or go to dashboard
        // Don't redirect from home page - let them navigate naturally
        return;
      }
      // Don't redirect authenticated users from home page
      // Let the AuthWrapper handle the proper flow when they try to access protected routes
    }
  }, [user, isLoaded, anonAadhaar, router]);

  // Show homepage for all users (authenticated and non-authenticated)
  return (
    <>
      <HomePage />
    </>
  );
}
