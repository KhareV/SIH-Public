"use client";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import HomePage from "./pages/index";

export default function Home() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && user) {
      // Check if user has completed onboarding
      const hasCompletedOnboarding = user.unsafeMetadata?.onboardingCompleted;

      // If user is authenticated and has completed onboarding, redirect to user-dashboard
      if (hasCompletedOnboarding) {
        router.push("/");
      }
      // If user is authenticated but hasn't completed onboarding, redirect to onboarding
      else {
        router.push("/onboarding");
      }
    }
  }, [user, isLoaded, router]);

  // Show homepage for non-authenticated users
  return (
    <>
      <HomePage />
    </>
  );
}
