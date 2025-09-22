import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  generateTraceSubmissionEmail,
  TraceEmailData,
} from "../../../lib/email-templates";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const emailData: TraceEmailData = await request.json();

    // Validate required fields
    if (
      !emailData.userEmail ||
      !emailData.userName ||
      !emailData.traceId ||
      !emailData.productName
    ) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: userEmail, userName, traceId, or productName",
        },
        { status: 400 }
      );
    }

    // Generate email content
    const emailContent = generateTraceSubmissionEmail(emailData);

    // Send email using Resend's onboarding domain for testing
    const { data, error } = await resend.emails.send({
      from: "Ayurvedic Trace <onboarding@resend.dev>",
      to: [emailData.userEmail],
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    });

    if (error) {
      console.error("Email sending error:", error);
      return NextResponse.json(
        {
          error: "Failed to send email",
          details: error.message,
        },
        { status: 500 }
      );
    }

    console.log("Email sent successfully:", data);

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
      emailId: data?.id,
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
