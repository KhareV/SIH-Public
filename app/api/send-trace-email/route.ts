import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  generateTraceSubmissionEmail,
  TraceEmailData,
} from "../../../lib/email-templates";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    console.log("📧 Email API called");

    const emailData: TraceEmailData = await request.json();
    console.log("📧 Email data received:", {
      userEmail: emailData.userEmail,
      userName: emailData.userName,
      traceId: emailData.traceId,
      productName: emailData.productName,
    });

    // Validate required fields
    if (
      !emailData.userEmail ||
      !emailData.userName ||
      !emailData.traceId ||
      !emailData.productName
    ) {
      console.log("❌ Missing required fields");
      return NextResponse.json(
        {
          error:
            "Missing required fields: userEmail, userName, traceId, or productName",
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailData.userEmail)) {
      console.log("❌ Invalid email format:", emailData.userEmail);
      return NextResponse.json(
        {
          error: "Invalid email format",
        },
        { status: 400 }
      );
    }

    console.log("📧 Generating email content...");
    const emailContent = generateTraceSubmissionEmail(emailData);
    console.log("📧 Email content generated successfully");

    // Check if Resend API key exists
    if (!process.env.RESEND_API_KEY) {
      console.log("❌ RESEND_API_KEY not found in environment variables");
      return NextResponse.json(
        {
          error: "Server configuration error: Missing API key",
        },
        { status: 500 }
      );
    }

    console.log("📧 Attempting to send email via Resend...");

    // Prepare attachments from Cloudinary URLs if available
    const attachments = [];
    if (emailData.cloudinaryUrls && Array.isArray(emailData.cloudinaryUrls)) {
      console.log(
        `📧 Processing ${emailData.cloudinaryUrls.length} images for attachments...`
      );
      // Download first 3 images from Cloudinary and prepare as attachments
      for (let i = 0; i < Math.min(3, emailData.cloudinaryUrls.length); i++) {
        try {
          const imageUrl = emailData.cloudinaryUrls[i];
          console.log(`📧 Downloading image ${i + 1}: ${imageUrl}`);
          const response = await fetch(imageUrl);
          if (response.ok) {
            const buffer = await response.arrayBuffer();
            const base64Content = Buffer.from(buffer).toString("base64");

            // Extract filename from URL or use default
            const filename =
              emailData.imageAttachments?.[i]?.name ||
              `trace_image_${i + 1}.jpg`;

            attachments.push({
              filename: filename,
              content: base64Content,
              type: "image/jpeg", // Default to JPEG, could be improved to detect actual type
            });
            console.log(`📧 Successfully prepared attachment: ${filename}`);
          }
        } catch (attachError) {
          console.warn(
            `📧 Failed to download image ${i + 1} for attachment:`,
            attachError
          );
        }
      }
      console.log(`📧 Total attachments prepared: ${attachments.length}`);
    } else {
      console.log("📧 No Cloudinary URLs provided for attachments");
    }

    // Add QR code as attachment if available
    if (emailData.qrCodeDataUrl) {
      console.log("📧 Adding QR code as email attachment...");
      console.log(
        "📧 QR code data URL length:",
        emailData.qrCodeDataUrl.length
      );
      console.log(
        "📧 QR code data URL preview:",
        emailData.qrCodeDataUrl.substring(0, 50) + "..."
      );
      try {
        // Convert base64 data URL to buffer for email attachment
        const base64Data = emailData.qrCodeDataUrl.split(",")[1];
        if (!base64Data) {
          console.error(
            "📧 Failed to extract base64 data from QR code data URL"
          );
          return;
        }
        const qrBuffer = Buffer.from(base64Data, "base64");
        console.log("📧 QR buffer size:", qrBuffer.length, "bytes");

        attachments.push({
          filename: "ipfs-qr-code.png",
          content: qrBuffer,
          type: "image/png",
          cid: "ipfs-qr-code", // Content-ID for inline embedding
          disposition: "inline",
        });
        console.log("📧 QR code attachment added successfully");
      } catch (qrError) {
        console.warn("📧 Failed to add QR code attachment:", qrError);
      }
    }

    // For testing: use verified email if original email might be blocked
    const recipientEmail =
      emailData.userEmail.includes("@example.com") ||
      emailData.userEmail === "test@example.com"
        ? "kharevedant05@gmail.com"
        : emailData.userEmail;

    console.log(
      `📧 Sending email to: ${recipientEmail} (original: ${emailData.userEmail})`
    );

    const emailPayload = {
      from: "Ayurvedic Trace <onboarding@resend.dev>",
      to: [recipientEmail],
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
      ...(attachments.length > 0 && { attachments }),
    };

    console.log(`📧 Sending email with ${attachments.length} attachments...`);
    const { data, error } = await resend.emails.send(emailPayload);

    if (error) {
      console.error("❌ Email sending error:", error);
      return NextResponse.json(
        {
          error: "Failed to send email",
          details: error.message || "Unknown Resend error",
          errorName: error.name || "unknown_error",
        },
        { status: 500 }
      );
    }

    console.log("✅ Email sent successfully:", data);

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
      emailId: data?.id,
    });
  } catch (error) {
    console.error("💥 API error:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
