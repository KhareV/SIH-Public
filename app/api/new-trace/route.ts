import { MongoClient } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  timeout: 120000, // 2 minutes timeout
});

const uri = process.env.NEXT_MONGODB_URI;
const dbName = "SIH";
const collectionName = "trace-data";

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

// Helper function to compress image before upload
async function compressImage(
  buffer: ArrayBuffer,
  file: File,
  maxSizeMB = 2
): Promise<string> {
  const originalSize = buffer.byteLength;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  console.log(
    `Original image size: ${(originalSize / 1024 / 1024).toFixed(2)}MB`
  );

  if (originalSize <= maxSizeBytes) {
    // If already small enough, return as is
    console.log("Image size acceptable, no compression needed");
    return Buffer.from(buffer).toString("base64");
  }

  // For now, just return the base64 - proper compression would require canvas API
  // which is not available in Node.js environment. The Cloudinary transformations
  // will handle the compression on their side.
  console.log("Image will be compressed by Cloudinary transformations");
  return Buffer.from(buffer).toString("base64");
}

// Helper function to upload with retry
async function uploadToCloudinaryWithRetry(
  dataUri: string,
  options: any,
  maxRetries = 3
): Promise<any> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Cloudinary upload attempt ${attempt}/${maxRetries}`);

      const uploadResult = await cloudinary.uploader.upload(dataUri, {
        ...options,
        timeout: 60000, // 1 minute timeout per attempt
      });

      console.log(`Cloudinary upload successful on attempt ${attempt}`);
      return uploadResult;
    } catch (error: any) {
      console.log(
        `Cloudinary upload attempt ${attempt} failed:`,
        error?.error?.message || error.message
      );

      if (attempt === maxRetries) {
        throw error;
      }

      // Wait before retry (exponential backoff)
      const waitTime = Math.pow(2, attempt - 1) * 1000; // 1s, 2s, 4s
      console.log(`Waiting ${waitTime}ms before retry...`);
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
  }
}

export async function POST(req: NextRequest) {
  try {
    // Get user from Clerk
    const { userId: clerkUserId } = await auth();

    if (!clerkUserId) {
      return NextResponse.json(
        { error: "Unauthorized - user not logged in" },
        { status: 401 }
      );
    }

    const formData = await req.formData();

    // Extract trace data
    const traceData = {
      productName: formData.get("productName") as string,
      template: formData.get("template") as string,
      batchSize: formData.get("batchSize") as string,
      location: formData.get("location") as string,
      description: formData.get("description") as string,
      stakeholders: JSON.parse(
        (formData.get("stakeholders") as string) || "[]"
      ),
      estimatedDuration: formData.get("estimatedDuration") as string,
      category: formData.get("category") as string,
      supplier: formData.get("supplier") as string,
      manufacturingDate: formData.get("manufacturingDate") as string,
      expiryDate: formData.get("expiryDate") as string,
      certifications: JSON.parse(
        (formData.get("certifications") as string) || "[]"
      ),
      qualityParameters: JSON.parse(
        (formData.get("qualityParameters") as string) || "{}"
      ),
    };

    // Validate required fields
    if (
      !traceData.productName ||
      !traceData.template ||
      !traceData.batchSize ||
      !traceData.location
    ) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: productName, template, batchSize, location",
        },
        { status: 400 }
      );
    }

    // Process images - upload to Cloudinary (process sequentially to avoid timeouts)
    const images = [];
    const imageFiles = formData.getAll("images") as File[];

    if (imageFiles.length === 0) {
      return NextResponse.json(
        { error: "At least one image is required" },
        { status: 400 }
      );
    }

    console.log(`Starting upload of ${imageFiles.length} images...`);

    // Process images one by one to avoid overwhelming Cloudinary
    for (let index = 0; index < imageFiles.length; index++) {
      const file = imageFiles[index];

      if (file instanceof File && file.size > 0) {
        console.log(
          `Processing image ${index + 1}/${imageFiles.length}: ${file.name}`
        );

        try {
          console.log(
            `Processing image: ${file.name}, size: ${(
              file.size /
              1024 /
              1024
            ).toFixed(2)}MB`
          );

          // Check file size limit (15MB - increased from 10MB)
          if (file.size > 15 * 1024 * 1024) {
            console.error(
              `Image too large: ${file.name} (${(
                file.size /
                1024 /
                1024
              ).toFixed(2)}MB)`
            );
            return NextResponse.json(
              { error: `Image too large: ${file.name}. Maximum size is 15MB.` },
              { status: 400 }
            );
          }

          // Convert file to buffer and compress if needed
          const buffer = await file.arrayBuffer();
          const base64 = await compressImage(buffer, file, 5); // Compress to max 5MB
          const dataUri = `data:${file.type};base64,${base64}`;

          console.log(
            `Compressed image ${file.name}, uploading to Cloudinary...`
          );

          // Upload to Cloudinary with retry logic
          const uploadResult = await uploadToCloudinaryWithRetry(dataUri, {
            folder: "oushadhichain/traces",
            resource_type: "image",
            public_id: `trace_${Date.now()}_${Math.random()
              .toString(36)
              .substr(2, 9)}`,
            transformation: [
              { width: 1200, height: 1200, crop: "limit" },
              { quality: "auto:low" }, // More aggressive compression
              { format: "webp" }, // Use WebP for better compression
              { fetch_format: "auto" },
            ],
            // Additional upload options
            eager: [
              { width: 300, height: 300, crop: "fill", quality: "auto:low" },
              { width: 800, height: 800, crop: "limit", quality: "auto:good" },
            ],
            flags: "progressive", // Progressive JPEG loading
          });

          images.push({
            id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            originalName: file.name,
            cloudinaryUrl: uploadResult.secure_url,
            cloudinaryId: uploadResult.public_id,
            size: file.size,
            type: file.type,
            category: formData.get(`imageCategory_${file.name}`) || "product",
            uploadedAt: new Date().toISOString(),
          });

          console.log(
            `Successfully uploaded ${file.name} to Cloudinary (${index + 1}/${
              imageFiles.length
            } complete)`
          );
        } catch (uploadError: any) {
          console.error("Error uploading image to Cloudinary:", uploadError);

          // Provide more specific error messages
          let errorMessage = `Failed to upload image: ${file.name}`;

          if (uploadError?.error?.name === "TimeoutError") {
            errorMessage += ` (Upload timeout - please check your internet connection and try again)`;
          } else if (uploadError?.error?.http_code === 499) {
            errorMessage += ` (Request timeout - the image may be too large or network is slow)`;
          } else if (uploadError?.error?.message) {
            errorMessage += ` (${uploadError.error.message})`;
          }

          return NextResponse.json({ error: errorMessage }, { status: 500 });
        }
      }
    }

    // Generate trace ID
    const traceId = `TRACE-${new Date().getFullYear()}-${Date.now()}`;

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // Create the trace document
    const newTrace = {
      traceId,
      clerkUserId,
      ...traceData,
      images,
      status: "active",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      registrationDate: new Date().toISOString(),

      // Additional trace metadata
      metadata: {
        registrationSuccess: true,
        blockchain: {
          hash: `0x${Math.random().toString(16).substr(2, 64)}`, // Simulated blockchain hash
          blockNumber: Math.floor(Math.random() * 1000000),
          network: "OushadhiChain",
        },
        qrCode: {
          data: traceId,
          url: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${traceId}`,
        },
        workflow: {
          currentStage: 1,
          totalStages: 5,
          nextStageDate: new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
          ).toISOString(), // 7 days from now
        },
      },
    };

    // Insert the trace data into MongoDB
    const result = await collection.insertOne(newTrace);

    console.log(`✅ Trace ${traceId} saved to MongoDB successfully`);

    return NextResponse.json({
      success: true,
      message: "Trace created successfully",
      data: {
        traceId,
        mongoId: result.insertedId,
        imagesUploaded: images.length,
        cloudinaryUrls: images.map((img) => img.cloudinaryUrl),
        blockchainHash: newTrace.metadata.blockchain.hash,
        qrCodeUrl: newTrace.metadata.qrCode.url,
      },
    });
  } catch (error) {
    console.error("Error creating trace:", error);
    return NextResponse.json(
      {
        error: "Failed to create trace",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// GET method to retrieve traces for a specific user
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
    const collection = db.collection(collectionName);

    // Get all traces for the logged-in user
    const traces = await collection
      .find({ clerkUserId })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    return NextResponse.json({
      success: true,
      data: traces,
      count: traces.length,
    });
  } catch (e) {
    console.error("Error fetching traces:", e);
    return NextResponse.json(
      { error: "Unable to fetch traces" },
      { status: 500 }
    );
  }
}
