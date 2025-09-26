export interface TraceEmailData {
  userName: string;
  userEmail: string;
  traceId: string;
  productName: string;
  template: string;
  batchSize: string;
  location: string;
  description: string;
  submissionTime: string;
  // New fields for image attachments
  cloudinaryUrls?: string[];
  imageAttachments?: Array<{
    name: string;
    url?: string;
    type: string;
  }>;
  imageCount?: number;
  // Additional fields from new-trace form
  category?: string;
  supplier?: string;
  manufacturingDate?: string;
  expiryDate?: string;
  stakeholders?: Array<any>;
  estimatedDuration?: string;
  qualityParameters?: Record<string, any>;
  blockchainHash?: string;
  qrCodeUrl?: string;
  // IPFS and ZKP fields
  ipfsHash?: string;
  ipfsGatewayUrl?: string;
  qrCodeDataUrl?: string;
  zkpSummary?: {
    geoVerified: boolean;
    speciesVerified: boolean;
    qualityVerified: boolean;
    totalVerifications: number;
  };
}

export interface VerificationEmailData {
  userName: string;
  userEmail: string;
  traceId: string;
  productName: string;
  verified: boolean;
  confidence: number;
  analysis: string;
  verificationDate: string;
  aiDetails?: any;
}

export const generateTraceSubmissionEmail = (data: TraceEmailData) => {
  const {
    userName,
    traceId,
    productName,
    template,
    batchSize,
    location,
    description,
    submissionTime,
  } = data;

  return {
    subject: `✅ Trace Submission Confirmed - ${productName} (${traceId})`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Trace Submission Confirmation</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8fafc;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #10B981 0%, #059669 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
            position: relative;
        }
        .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
            opacity: 0.3;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: bold;
            position: relative;
            z-index: 1;
        }
        .header .subtitle {
            margin: 10px 0 0 0;
            font-size: 16px;
            opacity: 0.9;
            position: relative;
            z-index: 1;
        }
        .content {
            background: white;
            padding: 40px 30px;
        }
        .greeting {
            font-size: 18px;
            margin-bottom: 20px;
            color: #2d3748;
        }
        .message {
            background: linear-gradient(135deg, #e6fffa 0%, #f0fff4 100%);
            border-left: 5px solid #10B981;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
            font-size: 16px;
            line-height: 1.7;
        }
        .trace-details {
            background: #f7fafc;
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
            border: 2px solid #e2e8f0;
        }
        .trace-details h3 {
            color: #2d3748;
            margin: 0 0 20px 0;
            font-size: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .detail-grid {
            display: grid;
            gap: 15px;
        }
        .detail-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 0;
            border-bottom: 1px solid #e2e8f0;
        }
        .detail-item:last-child {
            border-bottom: none;
        }
        .detail-label {
            font-weight: 600;
            color: #4a5568;
            font-size: 14px;
        }
        .detail-value {
            color: #2d3748;
            font-weight: 500;
            text-align: right;
            max-width: 60%;
            word-break: break-word;
        }
        .trace-id {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-family: 'Courier New', monospace;
            font-size: 14px;
            font-weight: bold;
        }
        .status-badge {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            padding: 6px 12px;
            border-radius: 15px;
            font-size: 12px;
            font-weight: bold;
            text-transform: uppercase;
        }
        .timeline {
            background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
            border-radius: 12px;
            padding: 20px;
            margin: 25px 0;
            text-align: center;
        }
        .timeline h4 {
            margin: 0 0 15px 0;
            color: #2d3748;
            font-size: 18px;
        }
        .timeline-text {
            color: #4a5568;
            font-size: 16px;
            line-height: 1.6;
        }
        .next-steps {
            background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
        }
        .next-steps h4 {
            margin: 0 0 15px 0;
            color: #2d3748;
            font-size: 18px;
        }
        .next-steps ul {
            margin: 0;
            padding-left: 20px;
            color: #4a5568;
        }
        .next-steps li {
            margin-bottom: 8px;
            line-height: 1.5;
        }
        .footer {
            background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .footer p {
            margin: 5px 0;
            opacity: 0.9;
        }
        .footer .support {
            background: rgba(255,255,255,0.1);
            padding: 15px;
            border-radius: 8px;
            margin: 20px 0;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #10B981 0%, #059669 100%);
            color: white;
            padding: 15px 30px;
            text-decoration: none;
            border-radius: 25px;
            font-weight: bold;
            margin: 20px 0;
            transition: transform 0.2s;
        }
        .cta-button:hover {
            transform: translateY(-2px);
        }
        .icon {
            display: inline-block;
            width: 20px;
            height: 20px;
            background: currentColor;
            mask-size: contain;
            mask-repeat: no-repeat;
            mask-position: center;
        }
        .check-icon {
            mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M5 13l4 4L19 7'%3E%3C/path%3E%3C/svg%3E");
        }
        .package-icon {
            mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'%3E%3C/path%3E%3C/svg%3E");
        }
        @media (max-width: 600px) {
            .container {
                margin: 10px;
                border-radius: 12px;
            }
            .header, .content, .footer {
                padding: 25px 20px;
            }
            .detail-item {
                flex-direction: column;
                align-items: flex-start;
                gap: 5px;
            }
            .detail-value {
                max-width: 100%;
                text-align: left;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 Trace Submission Confirmed</h1>
            <p class="subtitle">Your product trace is now under review</p>
        </div>
        
        <div class="content">
            <div class="greeting">
                Hello <strong>${userName}</strong>! 👋
            </div>
            
            <div class="message">
                <strong>Great news!</strong> Your product trace submission has been successfully received and is now under consideration by our quality assurance team. We're committed to maintaining the highest standards in our Ayurvedic supply chain traceability system.
            </div>
            
            <div class="trace-details">
                <h3>
                    <span class="icon package-icon"></span>
                    Trace Submission Details
                </h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">Trace ID</span>
                        <span class="detail-value trace-id">${traceId}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Product Name</span>
                        <span class="detail-value"><strong>${productName}</strong></span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Template Used</span>
                        <span class="detail-value">${template}</span>
                    </div>
                    ${
                      batchSize
                        ? `
                    <div class="detail-item">
                        <span class="detail-label">Batch Size</span>
                        <span class="detail-value">${batchSize}</span>
                    </div>
                    `
                        : ""
                    }
                    ${
                      location
                        ? `
                    <div class="detail-item">
                        <span class="detail-label">Location</span>
                        <span class="detail-value">${location}</span>
                    </div>
                    `
                        : ""
                    }
                    <div class="detail-item">
                        <span class="detail-label">Submission Time</span>
                        <span class="detail-value">${submissionTime}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Status</span>
                        <span class="detail-value status-badge">Under Review</span>
                    </div>
                    ${
                      data.imageCount
                        ? `
                    <div class="detail-item">
                        <span class="detail-label">Images Attached</span>
                        <span class="detail-value">${data.imageCount} product images</span>
                    </div>
                    `
                        : ""
                    }
                    ${
                      data.blockchainHash
                        ? `
                    <div class="detail-item">
                        <span class="detail-label">Blockchain Hash</span>
                        <span class="detail-value" style="font-family: monospace; font-size: 12px;">${data.blockchainHash}</span>
                    </div>
                    `
                        : ""
                    }
                    ${
                      data.ipfsHash
                        ? `
                    <div class="detail-item">
                        <span class="detail-label">IPFS Hash</span>
                        <span class="detail-value" style="font-family: monospace; font-size: 12px;">${data.ipfsHash}</span>
                    </div>
                    `
                        : ""
                    }
                    ${
                      data.zkpSummary && data.zkpSummary.totalVerifications > 0
                        ? `
                    <div class="detail-item">
                        <span class="detail-label">ZKP Verifications</span>
                        <span class="detail-value">${data.zkpSummary.totalVerifications}/3 completed</span>
                    </div>
                    `
                        : ""
                    }
                </div>
                ${
                  description
                    ? `
                <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
                    <div class="detail-label" style="margin-bottom: 8px;">Description:</div>
                    <div style="color: #4a5568; font-style: italic;">${description}</div>
                </div>
                `
                    : ""
                }
            </div>
            
            ${
              data.cloudinaryUrls && data.cloudinaryUrls.length > 0
                ? `
            <div class="trace-details">
                <h3>
                    <span class="icon package-icon"></span>
                    Product Images (${
                      data.imageCount || data.cloudinaryUrls.length
                    })
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-top: 15px;">
                    ${data.cloudinaryUrls
                      .slice(0, 3)
                      .map(
                        (url: string, index: number) => `
                    <div style="text-align: center;">
                        <img src="${url}" alt="Product Image ${
                          index + 1
                        }" style="width: 100%; max-width: 150px; height: 150px; object-fit: cover; border-radius: 8px; border: 2px solid #e2e8f0;">
                        <p style="margin: 8px 0 0 0; font-size: 12px; color: #6a737d;">Image ${
                          index + 1
                        }</p>
                    </div>
                    `
                      )
                      .join("")}
                </div>
                <p style="margin: 15px 0 0 0; font-size: 14px; color: #6a737d; text-align: center;">
                    <strong>Note:</strong> High-resolution images are attached to this email for your records.
                </p>
            </div>
            `
                : ""
            }
            
            ${
              data.ipfsGatewayUrl
                ? `
            <div class="trace-details">
                <h3>
                    🌐 IPFS Verification Portal
                </h3>
                <div style="text-align: center; margin: 20px 0;">
                    <p style="margin-bottom: 15px; color: #4a5568;">
                        <strong>Access your ZKP verification results stored on IPFS:</strong>
                    </p>
                    ${
                      data.qrCodeDataUrl
                        ? `
                    <div style="display: inline-block; padding: 20px; background: linear-gradient(135deg, #f0fdf4 0%, #e6fffa 100%); border-radius: 16px; border: 3px solid #10B981; margin-bottom: 15px;">
                        <img src="cid:ipfs-qr-code" alt="IPFS QR Code" style="width: 200px; height: 200px; border-radius: 8px; display: block;">
                        <p style="margin: 10px 0 0 0; font-size: 12px; color: #6b7280;">Scan with your phone camera</p>
                    </div>
                    `
                        : ""
                    }
                    <div style="margin-top: 15px; padding: 20px; background: linear-gradient(135deg, #10B981 0%, #059669 100%); border-radius: 12px; text-align: center;">
                        <p style="margin: 0 0 10px 0; font-size: 16px; color: white; font-weight: bold;">
                            🔗 Click to View Verification Results
                        </p>
                        <a href="${
                          data.ipfsGatewayUrl
                        }" style="display: inline-block; padding: 12px 24px; background: white; color: #059669; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 5px 0;">
                            Open IPFS Verification Portal
                        </a>
                        <p style="margin: 10px 0 0 0; font-family: monospace; font-size: 11px; color: rgba(255,255,255,0.8); word-break: break-all; line-height: 1.4;">
                            ${data.ipfsGatewayUrl}
                        </p>
                    </div>
                    ${
                      data.zkpSummary && data.zkpSummary.totalVerifications > 0
                        ? `
                    <div style="margin-top: 15px; padding: 15px; background: linear-gradient(135deg, #ede9fe 0%, #f3e8ff 100%); border-radius: 8px; border-left: 4px solid #8b5cf6;">
                        <h4 style="margin: 0 0 10px 0; color: #2d3748; font-size: 16px;">🔒 ZKP Verifications Included</h4>
                        <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
                            ${
                              data.zkpSummary.geoVerified
                                ? '<div style="display: flex; align-items: center; gap: 5px;"><span style="color: #10B981;">🌍</span><span style="color: #4a5568; font-size: 14px;">Geographic</span></div>'
                                : ""
                            }
                            ${
                              data.zkpSummary.speciesVerified
                                ? '<div style="display: flex; align-items: center; gap: 5px;"><span style="color: #10B981;">🌿</span><span style="color: #4a5568; font-size: 14px;">Species</span></div>'
                                : ""
                            }
                            ${
                              data.zkpSummary.qualityVerified
                                ? '<div style="display: flex; align-items: center; gap: 5px;"><span style="color: #10B981;">⭐</span><span style="color: #4a5568; font-size: 14px;">Quality</span></div>'
                                : ""
                            }
                        </div>
                    </div>
                    `
                        : ""
                    }
                </div>
                <div style="margin-top: 20px; padding: 15px; background: #fef3cd; border-radius: 8px; border-left: 4px solid #f59e0b;">
                    <h4 style="margin: 0 0 8px 0; color: #92400e; font-size: 14px;">📱 How to Use:</h4>
                    <ul style="margin: 0; padding-left: 20px; color: #92400e; font-size: 13px;">
                        <li>Click the button above to view verification results</li>
                        ${
                          data.qrCodeDataUrl
                            ? "<li>Or scan the QR code with your smartphone camera</li>"
                            : ""
                        }
                        <li>Share this link with stakeholders for verification</li>
                        <li>Data is permanently stored and immutable on IPFS</li>
                    </ul>
                </div>
            </div>
            `
                : ""
            }
            
            <div class="timeline">
                <h4>⏱️ Expected Timeline</h4>
                <p class="timeline-text">
                    Our quality assurance team typically reviews trace submissions within <strong>24-48 hours</strong>. 
                    You'll receive email notifications for any status updates or if additional information is required.
                </p>
            </div>
            
            <div class="next-steps">
                <h4>🚀 What Happens Next?</h4>
                <ul>
                    <li><strong>Initial Review:</strong> Our team will validate your submission details</li>
                    <li><strong>Quality Check:</strong> Compliance verification with Ayurvedic standards</li>
                    <li><strong>Blockchain Registration:</strong> Secure trace record creation</li>
                    <li><strong>Stakeholder Notification:</strong> Relevant parties will be informed</li>
                    <li><strong>Final Approval:</strong> Your trace will be activated in the system</li>
                </ul>
            </div>
            
            <div style="text-align: center;">
                <a href="#" class="cta-button">
                    Track Your Submission Status
                </a>
            </div>
        </div>
        
        <div class="footer">
            <div class="support">
                <h4>Need Help? 🤝</h4>
                <p>If you have any questions about your submission, please don't hesitate to reach out:</p>
                <p><strong>Email:</strong> support@ayurvedictrace.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Reference ID:</strong> ${traceId}</p>
            </div>
            
            <p>© 2025 Ayurvedic Trace Management System</p>
            <p>Advanced Supply Chain Traceability | Blockchain Powered</p>
            <p style="font-size: 12px; opacity: 0.7; margin-top: 15px;">
                This is an automated message. Please do not reply directly to this email.
            </p>
        </div>
    </div>
</body>
</html>
    `,
    text: `
Trace Submission Confirmation

Hello ${userName}!

Your product trace submission has been successfully received and is now under consideration by our quality assurance team.

Trace Details:
- Trace ID: ${traceId}
- Product Name: ${productName}
- Template: ${template}
- Batch Size: ${batchSize || "Not specified"}
- Location: ${location || "Not specified"}
- Submission Time: ${submissionTime}
- Status: Under Review
${data.imageCount ? `- Images Attached: ${data.imageCount} product images` : ""}
${data.blockchainHash ? `- Blockchain Hash: ${data.blockchainHash}` : ""}
${data.ipfsHash ? `- IPFS Hash: ${data.ipfsHash}` : ""}
${
  data.zkpSummary && data.zkpSummary.totalVerifications > 0
    ? `- ZKP Verifications: ${data.zkpSummary.totalVerifications}/3 completed`
    : ""
}

${description ? `Description: ${description}` : ""}

${
  data.cloudinaryUrls && data.cloudinaryUrls.length > 0
    ? `Product Images: ${
        data.imageCount || data.cloudinaryUrls.length
      } high-resolution images are attached to this email for your records.`
    : ""
}

${
  data.ipfsGatewayUrl
    ? `
IPFS Verification Portal:
Your ZKP verification results are stored on IPFS and can be accessed via:
${data.ipfsGatewayUrl}

This link provides immutable access to your verification data including:
${
  data.zkpSummary?.geoVerified
    ? "- Geographic verification (Zone-based proof)"
    : ""
}
${
  data.zkpSummary?.speciesVerified ? "- Species verification (AI-enhanced)" : ""
}
${
  data.zkpSummary?.qualityVerified ? "- Quality verification (Score-based)" : ""
}

You can share this link with stakeholders for transparent verification.
`
    : ""
}

Expected Timeline:
Our team typically reviews submissions within 24-48 hours. You'll receive email notifications for any status updates.

What Happens Next:
1. Initial Review - Team validates submission details
2. Quality Check - Compliance verification with Ayurvedic standards  
3. Blockchain Registration - Secure trace record creation
4. Stakeholder Notification - Relevant parties will be informed
5. Final Approval - Your trace will be activated in the system

Need Help?
Email: support@ayurvedictrace.com
Phone: +1 (555) 123-4567
Reference ID: ${traceId}

© 2025 Ayurvedic Trace Management System
    `,
  };
};

export const generateVerificationAcceptedEmail = (
  data: VerificationEmailData
) => {
  const {
    userName,
    traceId,
    productName,
    confidence,
    analysis,
    verificationDate,
    aiDetails,
  } = data;

  return {
    subject: `✅ Verification Complete - ${productName} Approved (${traceId})`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Verification - Approved</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8fafc;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background: linear-gradient(135deg, #10B981 0%, #059669 100%);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #10B981 0%, #059669 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
            position: relative;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: bold;
        }
        .header .subtitle {
            margin: 10px 0 0 0;
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            background: white;
            padding: 40px 30px;
        }
        .status-badge {
            background: linear-gradient(135deg, #10B981 0%, #059669 100%);
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            margin: 20px 0;
            display: inline-block;
            width: 100%;
            box-sizing: border-box;
        }
        .verification-details {
            background: #f0fff4;
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
            border: 2px solid #10B981;
        }
        .confidence-score {
            background: linear-gradient(135deg, #10B981 0%, #059669 100%);
            color: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
            font-size: 24px;
            font-weight: bold;
            margin: 20px 0;
        }
        .analysis {
            background: #f7fafc;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            border-left: 4px solid #10B981;
        }
        .footer {
            background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 Product Verification Complete</h1>
            <p class="subtitle">Your product has been approved!</p>
        </div>
        
        <div class="content">
            <div class="status-badge">
                ✅ APPROVED - Product Verified Successfully
            </div>
            
            <p>Hello <strong>${userName}</strong>! 👋</p>
            
            <p>Excellent news! Your product trace has successfully passed our AI verification process.</p>
            
            <div class="verification-details">
                <h3>📋 Verification Results</h3>
                <p><strong>Product:</strong> ${productName}</p>
                <p><strong>Trace ID:</strong> ${traceId}</p>
                <p><strong>Verification Date:</strong> ${verificationDate}</p>
                
                <div class="confidence-score">
                    ${confidence}% Match Confidence
                </div>
            </div>
            
            <div class="analysis">
                <h4>🔍 AI Analysis Report</h4>
                <p>${analysis}</p>
                
                ${
                  aiDetails &&
                  aiDetails.matchingFactors &&
                  aiDetails.matchingFactors.length > 0
                    ? `
                <div style="margin-top: 15px;">
                    <strong>✅ Matching Factors:</strong>
                    <ul>
                        ${aiDetails.matchingFactors
                          .map((factor: string) => `<li>${factor}</li>`)
                          .join("")}
                    </ul>
                </div>
                `
                    : ""
                }
            </div>
            
            <div style="background: #e6fffa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h4>🚀 What Happens Next?</h4>
                <ul>
                    <li><strong>✅ Approved Status:</strong> Your product is now in our approved traces database</li>
                    <li><strong>🔗 Blockchain Record:</strong> Permanent verification record created</li>
                    <li><strong>📊 Dashboard Access:</strong> View your approved traces in the dashboard</li>
                    <li><strong>🤝 Stakeholder Access:</strong> Authorized parties can now view verification status</li>
                </ul>
            </div>
        </div>
        
        <div class="footer">
            <p><strong>🎉 Congratulations on your successful verification!</strong></p>
            <p>Your commitment to quality and transparency in the Ayurvedic supply chain is appreciated.</p>
            <p style="font-size: 12px; opacity: 0.7; margin-top: 15px;">
                © 2025 Ayurvedic Trace Management System - AI-Powered Verification
            </p>
        </div>
    </div>
</body>
</html>
    `,
    text: `
✅ PRODUCT VERIFICATION - APPROVED

Hello ${userName}!

Great news! Your product trace has successfully passed our AI verification process.

Verification Results:
- Product: ${productName}
- Trace ID: ${traceId}
- Verification Date: ${verificationDate}
- Confidence Score: ${confidence}%

AI Analysis: ${analysis}

${
  aiDetails && aiDetails.matchingFactors
    ? `
Matching Factors:
${aiDetails.matchingFactors.map((factor: string) => `- ${factor}`).join("\n")}
`
    : ""
}

What Happens Next:
✅ Your product is now in our approved traces database
🔗 Permanent verification record created on blockchain
📊 View your approved traces in the dashboard
🤝 Authorized parties can now view verification status

Congratulations on your successful verification!

© 2025 Ayurvedic Trace Management System
    `,
  };
};

export const generateVerificationRejectedEmail = (
  data: VerificationEmailData
) => {
  const {
    userName,
    traceId,
    productName,
    confidence,
    analysis,
    verificationDate,
    aiDetails,
  } = data;

  return {
    subject: `❌ Verification Review Required - ${productName} (${traceId})`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Verification - Review Required</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8fafc;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background: linear-gradient(135deg, #EF4444 0%, #DC2626 100%);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #EF4444 0%, #DC2626 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: bold;
        }
        .header .subtitle {
            margin: 10px 0 0 0;
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            background: white;
            padding: 40px 30px;
        }
        .status-badge {
            background: linear-gradient(135deg, #EF4444 0%, #DC2626 100%);
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            margin: 20px 0;
            display: inline-block;
            width: 100%;
            box-sizing: border-box;
        }
        .verification-details {
            background: #fef2f2;
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
            border: 2px solid #EF4444;
        }
        .confidence-score {
            background: linear-gradient(135deg, #EF4444 0%, #DC2626 100%);
            color: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
            font-size: 24px;
            font-weight: bold;
            margin: 20px 0;
        }
        .analysis {
            background: #f7fafc;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            border-left: 4px solid #EF4444;
        }
        .next-steps {
            background: #fef3cd;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            border-left: 4px solid #F59E0B;
        }
        .footer {
            background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔍 Verification Review Required</h1>
            <p class="subtitle">Additional verification needed</p>
        </div>
        
        <div class="content">
            <div class="status-badge">
                ⚠️ REQUIRES REVIEW - Manual Verification Needed
            </div>
            
            <p>Hello <strong>${userName}</strong>,</p>
            
            <p>Thank you for submitting your product trace. Our AI verification system has completed its analysis and determined that additional manual review is required.</p>
            
            <div class="verification-details">
                <h3>📋 Verification Results</h3>
                <p><strong>Product:</strong> ${productName}</p>
                <p><strong>Trace ID:</strong> ${traceId}</p>
                <p><strong>Verification Date:</strong> ${verificationDate}</p>
                
                <div class="confidence-score">
                    ${confidence}% Match Confidence
                </div>
                
                <p><strong>Status:</strong> Requires Manual Review</p>
            </div>
            
            <div class="analysis">
                <h4>🔍 AI Analysis Report</h4>
                <p>${analysis}</p>
                
                ${
                  aiDetails &&
                  aiDetails.concerningFactors &&
                  aiDetails.concerningFactors.length > 0
                    ? `
                <div style="margin-top: 15px;">
                    <strong>⚠️ Areas of Concern:</strong>
                    <ul>
                        ${aiDetails.concerningFactors
                          .map((factor: string) => `<li>${factor}</li>`)
                          .join("")}
                    </ul>
                </div>
                `
                    : ""
                }
                
                ${
                  aiDetails && aiDetails.recommendations
                    ? `
                <div style="margin-top: 15px;">
                    <strong>💡 Recommendations:</strong>
                    <p>${aiDetails.recommendations}</p>
                </div>
                `
                    : ""
                }
            </div>
            
            <div class="next-steps">
                <h4>📋 Next Steps</h4>
                <ul>
                    <li><strong>Manual Review:</strong> Our quality team will review your submission within 24-48 hours</li>
                    <li><strong>Additional Information:</strong> We may contact you for clarification or additional images</li>
                    <li><strong>Resubmission:</strong> You may resubmit with improved images or documentation</li>
                    <li><strong>Appeal Process:</strong> Contact support if you believe this decision is incorrect</li>
                </ul>
            </div>
            
            <div style="background: #e6fffa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h4>🤝 Need Help?</h4>
                <p>Our support team is here to help you improve your submission:</p>
                <p><strong>Email:</strong> verification@ayurvedictrace.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Reference ID:</strong> ${traceId}</p>
            </div>
        </div>
        
        <div class="footer">
            <p><strong>We're committed to maintaining the highest quality standards.</strong></p>
            <p>This review process ensures the integrity of our Ayurvedic supply chain verification system.</p>
            <p style="font-size: 12px; opacity: 0.7; margin-top: 15px;">
                © 2025 Ayurvedic Trace Management System - AI-Powered Verification
            </p>
        </div>
    </div>
</body>
</html>
    `,
    text: `
⚠️ PRODUCT VERIFICATION - REVIEW REQUIRED

Hello ${userName},

Thank you for submitting your product trace. Our AI verification system has completed its analysis and determined that additional manual review is required.

Verification Results:
- Product: ${productName}
- Trace ID: ${traceId}
- Verification Date: ${verificationDate}
- Confidence Score: ${confidence}%
- Status: Requires Manual Review

AI Analysis: ${analysis}

${
  aiDetails && aiDetails.concerningFactors
    ? `
Areas of Concern:
${aiDetails.concerningFactors.map((factor: string) => `- ${factor}`).join("\n")}
`
    : ""
}

${
  aiDetails && aiDetails.recommendations
    ? `
Recommendations: ${aiDetails.recommendations}
`
    : ""
}

Next Steps:
- Manual Review: Our quality team will review within 24-48 hours
- Additional Information: We may contact you for clarification
- Resubmission: You may resubmit with improved documentation
- Appeal Process: Contact support if needed

Need Help?
Email: verification@ayurvedictrace.com
Phone: +1 (555) 123-4567
Reference ID: ${traceId}

© 2025 Ayurvedic Trace Management System
    `,
  };
};
