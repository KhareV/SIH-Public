import { MongoClient } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const uri = process.env.NEXT_MONGODB_URI;
  if (!uri) {
    return NextResponse.json(
      { error: "MongoDB URI is not defined" },
      { status: 500 }
    );
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    const database = client.db("SIH");
    const collection = database.collection("herb-batches-data");
    const data = await collection.find({}).toArray();
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  } finally {
    await client.close();
  }
}
