import { LogInWithAnonAadhaar, useAnonAadhaar } from "@anon-aadhaar/react";
import { useEffect } from "react";

export default function Home() {
  const [anonAadhaar] = useAnonAadhaar();

  useEffect(() => {
    console.log("Anon Aadhaar status: ", anonAadhaar.status);
  }, [anonAadhaar]);

  return (
    <div>
      <LogInWithAnonAadhaar
        nullifierSeed={process.env.NEXT_PUBLIC_NULLIFIER_SEED}
      />
      <p>{anonAadhaar?.status}</p>
    </div>
  );
}
