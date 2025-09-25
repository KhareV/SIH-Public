import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  generateVerificationAcceptedEmail,
  generateVerificationRejectedEmail,
  VerificationEmailData,
} from "../../../lib/email-templates";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    console.log("📧 Verification Email API called");

    const emailData: VerificationEmailData = await request.json();
    console.log("📧 Verification email data received:", {
      userEmail: emailData.userEmail,
      userName: emailData.userName,
      traceId: emailData.traceId,
      productName: emailData.productName,
      verified: emailData.verified,
      confidence: emailData.confidence,
    });

    // Validate required fields
    if (
      !emailData.userEmail ||
      !emailData.userName ||
      !emailData.traceId ||
      !emailData.productName ||
      emailData.verified === undefined ||
      emailData.confidence === undefined ||
      emailData.confidence === null
    ) {
      console.log("❌ Missing required fields for verification email");
      return NextResponse.json(
        {
          error:
            "Missing required fields: userEmail, userName, traceId, productName, verified, or confidence",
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

    console.log("📧 Generating verification email content...");

    // Generate appropriate email based on verification result
    const emailContent = emailData.verified
      ? generateVerificationAcceptedEmail(emailData)
      : generateVerificationRejectedEmail(emailData);

    console.log(
      `📧 Generated ${
        emailData.verified ? "APPROVED" : "REJECTED"
      } email content`
    );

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

    console.log("📧 Attempting to send verification email via Resend...");
    const { data, error } = await resend.emails.send({
      from: "Ayurvedic Verification <onboarding@resend.dev>",
      to: [emailData.userEmail],
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    });

    if (error) {
      console.error("❌ Verification email sending error:", error);
      return NextResponse.json(
        {
          error: "Failed to send verification email",
          details: error.message || "Unknown Resend error",
          errorName: error.name || "unknown_error",
        },
        { status: 500 }
      );
    }

    console.log("✅ Verification email sent successfully:", data);

    return NextResponse.json({
      success: true,
      message: `Verification email sent successfully (${
        emailData.verified ? "APPROVED" : "REJECTED"
      })`,
      emailId: data?.id,
      status: emailData.verified ? "approved" : "rejected",
    });
  } catch (error) {
    console.error("💥 Verification Email API error:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
