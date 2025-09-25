import { MongoClient } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

const uri = process.env.NEXT_MONGODB_URI;
const dbName = "SIH";
const collectionName = "user-onboarding-data";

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

export async function POST(req: NextRequest) {
  try {
    const userData = await req.json();

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // Create the user document
    const newUser = {
      ...userData,
      id: userData.userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Insert the user data into MongoDB
    const result = await collection.insertOne(newUser);

    // Also update Clerk user metadata to mark onboarding as completed
    // This will help with the authentication flow
    try {
      // You might want to update the Clerk user here if needed
      // const { clerkClient } = require('@clerk/nextjs/server');
      // await clerkClient.users.updateUserMetadata(userData.clerkUserId, {
      //   unsafeMetadata: { onboardingCompleted: true }
      // });
    } catch (clerkError) {
      console.warn("Could not update Clerk metadata:", clerkError);
      // Don't fail the request if Clerk update fails
    }

    return NextResponse.json({
      success: true,
      message: "User data saved successfully to MongoDB",
      userId: userData.userId,
      mongoId: result.insertedId,
    });
  } catch (error) {
    console.error("Error saving user data to MongoDB:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error saving user data to MongoDB",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
