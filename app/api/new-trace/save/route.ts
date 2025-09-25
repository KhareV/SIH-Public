import { NextRequest, NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import upload, { cloudinary } from "../../../../lib/cloudinary";
import { Readable } from "stream";

export const config = {
  api: {
    bodyParser: false,
  },
};

async function buffer(readable) {
  const chunks = [];
  for await (const chunk of readable) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

const uploadMiddleware = upload.single("image");

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const body = Object.fromEntries(formData);
    const image = (body.image as Blob) || null;

    const client = await clientPromise;
    const db = client.db("SIH");
    const collection = db.collection("new-trace");

    let imageUrl = "";

    if (image) {
      const buffer = Buffer.from(await image.arrayBuffer());
      const stream = Readable.from(buffer);

      const cloudinaryUploadPromise = new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: "sih-new-trace",
            public_id:
              typeof body.productName === "string"
                ? body.productName
                : new Date().toISOString(),
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );
        stream.pipe(uploadStream);
      });

      const uploadResult: any = await cloudinaryUploadPromise;
      imageUrl = uploadResult.secure_url;
    }

    const traceData = {
      ...body,
      imageUrl,
      createdAt: new Date(),
    };

    await collection.insertOne(traceData);

    return NextResponse.json(
      { message: "Trace data saved successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving trace data:", error);
    return NextResponse.json(
      { message: "Error saving trace data", error },
      { status: 500 }
    );
  }
}
