import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import DOMPurify from "dompurify";

const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;

function sanitizeInput(value: string): string {
	return DOMPurify.sanitize(value, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { iWantTo, fullName, company, email, phone, projectDescription, budget, timeline, captchaToken } = body;

    // Validate required fields
    if (!captchaToken) {
      return NextResponse.json(
        { error: "reCAPTCHA verification required" },
        { status: 400 }
      );
    }

    // Sanitize all inputs
    const sanitized = {
      iWantTo: sanitizeInput(iWantTo),
      fullName: sanitizeInput(fullName),
      company: sanitizeInput(company),
      email: sanitizeInput(email),
      phone: sanitizeInput(phone),
      projectDescription: sanitizeInput(projectDescription),
      budget: budget ? sanitizeInput(budget) : null,
      timeline: timeline ? sanitizeInput(timeline) : null,
    };

    // Basic validation
    if (!sanitized.fullName || !sanitized.company || !sanitized.email || !sanitized.phone || !sanitized.projectDescription) {
      return NextResponse.json(
        { error: "All required fields must be provided" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(sanitized.email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Verify reCAPTCHA token with Google
    const captchaSecret = RECAPTCHA_SECRET_KEY;
    if (!captchaSecret || captchaSecret === "YOUR_RECAPTCHA_SECRET_KEY_HERE") {
      console.warn("reCAPTCHA secret key not configured - skipping verification in development");
    } else {
      const captchaVerification = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: captchaSecret,
            response: captchaToken,
          }),
        }
      );

      const captchaData = await captchaVerification.json();

      if (!captchaData.success) {
        return NextResponse.json(
          { error: "reCAPTCHA verification failed", details: captchaData["error-codes"] },
          { status: 400 }
        );
      }
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: "support@zetatech.asia",
        pass: "#Zeta123#",
      },
      debug: true,
      logger: true,
    });

     const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5fa;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
    <tr>
      <td style="background: linear-gradient(135deg, #4D2BD4 0%, #6C63FF 100%); padding: 30px 40px; border-radius: 12px 12px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700;">New Project Inquiry</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0 0; font-size: 14px;">Zeta Agency Website</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 40px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding-bottom: 20px;">
              <p style="color: #886DFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Interest</p>
              <p style="color: #1a1a2e; font-size: 16px; font-weight: 600; margin: 0;">${sanitized.iWantTo}</p>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 20px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="width: 50%; padding-right: 10px;">
                    <p style="color: #886DFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Full Name</p>
                    <p style="color: #1a1a2e; font-size: 16px; margin: 0;">${sanitized.fullName}</p>
                  </td>
                  <td style="width: 50%; padding-left: 10px;">
                    <p style="color: #886DFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Company</p>
                    <p style="color: #1a1a2e; font-size: 16px; margin: 0;">${sanitized.company}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 20px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="width: 50%; padding-right: 10px;">
                    <p style="color: #886DFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Email</p>
                    <p style="color: #1a1a2e; font-size: 16px; margin: 0;">${sanitized.email}</p>
                  </td>
                  <td style="width: 50%; padding-left: 10px;">
                    <p style="color: #886DFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Phone</p>
                    <p style="color: #1a1a2e; font-size: 16px; margin: 0;">${sanitized.phone}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          ${sanitized.budget ? `
          <tr>
            <td style="padding-bottom: 20px;">
              <p style="color: #886DFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Estimated Budget</p>
              <p style="color: #1a1a2e; font-size: 16px; margin: 0;">${sanitized.budget}</p>
            </td>
          </tr>
          ` : ''}
          ${sanitized.timeline ? `
          <tr>
            <td style="padding-bottom: 20px;">
              <p style="color: #886DFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Delivery Timeline</p>
              <p style="color: #1a1a2e; font-size: 16px; margin: 0;">${sanitized.timeline}</p>
            </td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding-bottom: 20px;">
              <p style="color: #886DFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Project Description</p>
              <div style="background: #f8f9fc; border-radius: 8px; padding: 16px; color: #4a4a5a; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${sanitized.projectDescription}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding: 20px 40px; border-top: 1px solid #eee; text-align: center;">
        <p style="color: #999; font-size: 12px; margin: 0;">This email was sent from Zeta Agency Contact Form</p>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    await transporter.sendMail({
      from: `"Zeta Agency Website" <support@zetatech.asia>`,
      to: "support@zetatech.asia",
      subject: `New Inquiry: ${iWantTo} - ${fullName} from ${company}`,
      html: emailHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to send email", details: errorMessage },
      { status: 500 }
    );
  }
}