import { MongoClient } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

const uri = process.env.NEXT_MONGODB_URI;
const dbName = "SIH";

if (!uri) {
  throw new Error(
    "Please define the NEXT_MONGODB_URI environment variable inside .env.local"
  );
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  let globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>;
  };

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri);
    globalWithMongo._mongoClientPromise = client.connect();
  }
  clientPromise = globalWithMongo._mongoClientPromise;
} else {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export async function GET(request: NextRequest) {
  try {
    // Get user from Clerk
    const { userId: clerkUserId } = await auth();

    if (!clerkUserId) {
      return NextResponse.json(
        { error: "Unauthorized - user not logged in" },
        { status: 401 }
      );
    }

    const client = await clientPromise;
    const db = client.db(dbName);

    // Get all traces with verification status
    const traceDataCollection = db.collection("trace-data");
    const acceptedCollection = db.collection("accepted-traces");
    const rejectedCollection = db.collection("rejected-traces");
    const verificationCollection = db.collection("trace-verifications");

    // Fetch all user's traces
    const allTraces = await traceDataCollection
      .find({ clerkUserId })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    // Fetch verification details for each trace
    const tracesWithVerification = await Promise.all(
      allTraces.map(async (trace) => {
        // Get verification details if available
        const verification = await verificationCollection.findOne({
          traceId: trace.traceId,
          clerkUserId,
        });

        // Check if trace is in accepted or rejected collection
        let finalLocation = "pending";
        if (trace.verificationStatus === "accepted") {
          const acceptedTrace = await acceptedCollection.findOne({
            traceId: trace.traceId,
          });
          if (acceptedTrace) finalLocation = "accepted";
        } else if (trace.verificationStatus === "rejected") {
          const rejectedTrace = await rejectedCollection.findOne({
            traceId: trace.traceId,
          });
          if (rejectedTrace) finalLocation = "rejected";
        }

        return {
          ...trace,
          verification: verification || null,
          finalLocation,
          status: trace.verificationStatus || "pending",
          confidence: trace.verificationConfidence || null,
        };
      })
    );

    // Get summary statistics
    const stats = {
      total: allTraces.length,
      accepted: tracesWithVerification.filter((t) => t.status === "accepted")
        .length,
      rejected: tracesWithVerification.filter((t) => t.status === "rejected")
        .length,
      pending: tracesWithVerification.filter(
        (t) => t.status === "pending" || !t.status
      ).length,
    };

    return NextResponse.json({
      success: true,
      data: {
        traces: tracesWithVerification,
        stats,
      },
    });
  } catch (error) {
    console.error("Error fetching verification dashboard:", error);
    return NextResponse.json(
      { error: "Unable to fetch verification data" },
      { status: 500 }
    );
  }
}
