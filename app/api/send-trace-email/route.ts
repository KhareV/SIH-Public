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
    const { data, error } = await resend.emails.send({
      from: "Ayurvedic Trace <onboarding@resend.dev>",
      to: [emailData.userEmail],
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    });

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
