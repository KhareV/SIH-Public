"use client";
import { useAuth, useUser } from "@clerk/nextjs";
import { useAnonAadhaar } from "@anon-aadhaar/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { SignIn } from "@clerk/nextjs";
import Layout from "../layout/Layout";
export default function AuthWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const [anonAadhaar] = useAnonAadhaar();
  const pathname = usePathname();
  const router = useRouter();
  const redirectTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Public routes that don't require authentication
  const publicRoutes = ["/", "/sign-in", "/sign-up"];
  // Routes that require Clerk auth but not Anon Aadhaar
  const clerkOnlyRoutes = ["/anon-auth"];
  const isPublicRoute = publicRoutes.includes(pathname);
  const isClerkOnlyRoute = clerkOnlyRoutes.includes(pathname);

  useEffect(() => {
    // Clear any existing timeout
    if (redirectTimeoutRef.current) {
      clearTimeout(redirectTimeoutRef.current);
    }

    if (isLoaded && isSignedIn && user) {
      // Check if user has completed onboarding
      const hasCompletedOnboarding = user.unsafeMetadata?.onboardingCompleted;
      const hasAnonAuth = anonAadhaar?.status === "logged-in";

      // Use timeout to prevent rapid redirects
      redirectTimeoutRef.current = setTimeout(() => {
        // ALWAYS allow access to home page (/) - no redirects from home
        if (pathname === "/") {
          return;
        }

        // Authentication flow for protected routes only:
        if (!hasAnonAuth && pathname !== "/anon-auth" && !isPublicRoute) {
          // User needs Anon Aadhaar verification for protected routes
          router.push("/anon-auth");
        } else if (
          hasAnonAuth &&
          !hasCompletedOnboarding &&
          pathname !== "/onboarding" &&
          pathname !== "/"
        ) {
          // User has Anon Aadhaar but needs onboarding (except from home)
          router.push("/onboarding");
        } else if (
          hasAnonAuth &&
          hasCompletedOnboarding &&
          (pathname === "/onboarding" || pathname === "/anon-auth")
        ) {
          // Only redirect to dashboard from auth/onboarding pages, not from home
          router.push("/");
        }
      }, 500); // 500ms delay to prevent rapid redirects
    }

    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, [
    isLoaded,
    isSignedIn,
    user,
    anonAadhaar,
    pathname,
    router,
    isPublicRoute,
  ]);

  // Show loading spinner while Clerk is loading
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Loading OushadhiChain...
          </h2>
          <p className="text-slate-400">Connecting to the sacred network</p>
        </div>
      </div>
    );
  }

  // If user is not signed in and trying to access a protected route, show sign in
  if (!isSignedIn && !isPublicRoute && !isClerkOnlyRoute) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Welcome to OushadhiChain
              </h1>
              <p className="text-slate-300 text-lg">
                Sacred Ayurvedic Traceability Platform
              </p>
            </div>
            <SignIn
              routing="hash"
              signUpUrl="/sign-up"
              afterSignInUrl="/anon-auth"
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "bg-slate-800/80 backdrop-blur-xl border border-blue-500/30 shadow-2xl",
                  headerTitle: "text-white",
                  headerSubtitle: "text-slate-300",
                  socialButtonsBlockButton:
                    "bg-slate-700/50 border-slate-600/50 text-white hover:bg-slate-600/50",
                  formFieldLabel: "text-slate-300",
                  formFieldInput:
                    "bg-slate-700/50 border-slate-600/50 text-white",
                  footerActionLink: "text-blue-400 hover:text-blue-300",
                },
              }}
            />
          </div>
        </div>
      </Layout>
    );
  }

  // Render children for authenticated users or public routes
  return <>{children}</>;
}
