import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { generateComprehensiveQRCode } from "@/lib/qr-code-utils";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    console.log("📧 Testing QR code email sending...");

    // Generate a QR code for testing
    const testUrl = "https://gateway.pinata.cloud/ipfs/QmTest123";
    const qrResult = await generateComprehensiveQRCode(testUrl);

    if (!qrResult.success || !qrResult.dataUrl) {
      return NextResponse.json(
        { error: "Failed to generate QR code" },
        { status: 500 }
      );
    }

    console.log("📧 QR code generated:", {
      hasDataUrl: !!qrResult.dataUrl,
      dataUrlLength: qrResult.dataUrl.length,
      dataUrlPreview: qrResult.dataUrl.substring(0, 50) + "...",
    });

    // Convert QR code to attachment
    const base64Data = qrResult.dataUrl.split(",")[1];
    const qrBuffer = Buffer.from(base64Data, "base64");

    console.log("📧 QR buffer created:", {
      bufferSize: qrBuffer.length,
      isBuffer: Buffer.isBuffer(qrBuffer),
    });

    const attachments = [
      {
        filename: "test-qr-code.png",
        content: qrBuffer,
        type: "image/png",
        cid: "test-qr-code",
        disposition: "inline" as const,
      },
    ];

    const emailHTML = `
      <html>
        <body style="font-family: Arial, sans-serif; margin: 0; padding: 20px;">
          <h2>QR Code Email Test</h2>
          <p>This is a test email to verify QR code attachment works.</p>
          
          <div style="text-align: center; margin: 20px 0;">
            <h3>QR Code Attachment Test</h3>
            <img src="cid:test-qr-code" alt="Test QR Code" style="width: 200px; height: 200px; border: 2px solid #ccc; border-radius: 8px;" />
          </div>
          
          <p>If you can see the QR code above, the attachment is working correctly!</p>
          
          <p><strong>Test URL:</strong> ${testUrl}</p>
        </body>
      </html>
    `;

    const emailPayload = {
      from: "QR Test <onboarding@resend.dev>",
      to: "kharevedant05@gmail.com", // Using verified email for testing
      subject: "🔲 QR Code Email Attachment Test",
      html: emailHTML,
      attachments,
    };

    console.log("📧 Sending email with payload:", {
      ...emailPayload,
      attachments: emailPayload.attachments.map((att) => ({
        filename: att.filename,
        type: att.type,
        cid: att.cid,
        disposition: att.disposition,
        contentSize: att.content.length,
      })),
    });

    const emailResult = await resend.emails.send(emailPayload);

    console.log("📧 Email send result:", emailResult);

    return NextResponse.json({
      success: true,
      message: "QR code email test sent successfully",
      data: {
        emailId: emailResult.data?.id,
        qrCodeGenerated: true,
        attachmentCreated: true,
        testUrl,
      },
    });
  } catch (error) {
    console.error("❌ QR email test failed:", error);
    return NextResponse.json(
      {
        error: "Failed to send QR code test email",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
