
const Message = require("../models/message");
const transporter = require("../config/emailService");

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const emailHeader = `
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0f172a;padding:28px 20px;">
    <tr>
      <td align="center">
        <div style="color:#ffffff;font-size:22px;font-weight:700;letter-spacing:0.2px;">Saifuddin Mondal</div>
        <div style="color:#a5b4fc;font-size:12px;margin-top:6px;letter-spacing:1.2px;text-transform:uppercase;">Full Stack Developer</div>
      </td>
    </tr>
  </table>
`;

const emailFooter = `
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #e2e8f0;padding-top:20px;">
    <tr>
      <td style="color:#64748b;font-size:13px;line-height:20px;">
        <strong style="color:#334155;">Saifuddin Mondal</strong><br />
        Full Stack Developer
      </td>
    </tr>
  </table>
`;

const createMessage = async (req, res) => {
  try {
    const { name, email, contact, subject, message } = req.body;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeContact = escapeHtml(contact || "Not provided");
    const safeSubject = escapeHtml(subject || "Portfolio Inquiry");
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    // Save message in MongoDB
    const newMessage = await Message.create({
      name,
      email,
      contact: contact || "",
      subject: subject || "Portfolio Inquiry",
      message,
    });

    // Send email notification to Admin
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        replyTo: email,
        subject: `New Portfolio Message: ${subject || "Portfolio Inquiry"}`,
        text: `
New message received.

Name: ${name}
Email: ${email}
Contact: ${contact || "Not provided"}
Subject: ${subject || "Portfolio Inquiry"}

Message:
${message}
        `,
        html: `
          <!doctype html>
          <html>
            <body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:32px 12px;">
                <tr>
                  <td align="center">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.08);">
                      <tr>
                        <td>${emailHeader}</td>
                      </tr>
                      <tr>
                        <td style="padding:36px;">
                          <div style="color:#4f46e5;font-size:13px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;">New Portfolio Inquiry</div>
                          <h1 style="color:#0f172a;font-size:24px;line-height:32px;margin:10px 0 24px;">You received a new message</h1>
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                            <tr>
                              <td style="padding:12px 14px;border:1px solid #e2e8f0;color:#64748b;font-size:13px;width:100px;"><strong>Name</strong></td>
                              <td style="padding:12px 14px;border:1px solid #e2e8f0;color:#1e293b;font-size:14px;">${safeName}</td>
                            </tr>
                            <tr>
                              <td style="padding:12px 14px;border:1px solid #e2e8f0;color:#64748b;font-size:13px;"><strong>Email</strong></td>
                              <td style="padding:12px 14px;border:1px solid #e2e8f0;color:#1e293b;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#4f46e5;text-decoration:none;">${safeEmail}</a></td>
                            </tr>
                            <tr>
                              <td style="padding:12px 14px;border:1px solid #e2e8f0;color:#64748b;font-size:13px;"><strong>Contact</strong></td>
                              <td style="padding:12px 14px;border:1px solid #e2e8f0;color:#1e293b;font-size:14px;">${safeContact}</td>
                            </tr>
                            <tr>
                              <td style="padding:12px 14px;border:1px solid #e2e8f0;color:#64748b;font-size:13px;"><strong>Subject</strong></td>
                              <td style="padding:12px 14px;border:1px solid #e2e8f0;color:#1e293b;font-size:14px;">${safeSubject}</td>
                            </tr>
                          </table>
                          <div style="margin-top:24px;">
                            <div style="color:#64748b;font-size:13px;font-weight:700;margin-bottom:8px;">MESSAGE</div>
                            <div style="background:#f8fafc;border-left:4px solid #6366f1;border-radius:6px;color:#334155;font-size:15px;line-height:24px;padding:18px;">${safeMessage}</div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:0 36px 36px;">${emailFooter}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </body>
          </html>
        `,
      });
    } catch (emailError) {
      console.error("Admin Email Error:", emailError);
    }

    // Send confirmation email to Visitor
    let confirmationEmailSent = false;

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Thank you for contacting Saifuddin Mondal",
        text: `
Hello ${name},

Thank you for your time. I have received your message and will connect with you shortly via email.

Best regards,
Saifuddin Mondal
        `,
        html: `
          <!doctype html>
          <html>
            <body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:32px 12px;">
                <tr>
                  <td align="center">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.08);">
                      <tr>
                        <td>${emailHeader}</td>
                      </tr>
                      <tr>
                        <td style="padding:36px;">
                          <div style="color:#4f46e5;font-size:13px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;">Message Received</div>
                          <h1 style="color:#0f172a;font-size:26px;line-height:34px;margin:10px 0 18px;">Thank you, ${safeName}.</h1>
                          <p style="color:#475569;font-size:16px;line-height:26px;margin:0 0 16px;">Thank you for taking the time to contact me. I have received your message and will connect with you shortly via email.</p>
                          <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:24px;">
                            <tr>
                              <td style="background:#eef2ff;border-radius:8px;color:#3730a3;font-size:14px;line-height:22px;padding:14px 16px;">
                                You can expect a reply to <strong>${safeEmail}</strong>.
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:0 36px 36px;">${emailFooter}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </body>
          </html>
        `,
      });
      confirmationEmailSent = true;
    } catch (emailError) {
      console.error("Visitor Confirmation Error:", emailError);
    }

    return res.status(201).json({
      success: true,
      message: "Message received successfully!",
      data: {
        id: newMessage._id,
        name: newMessage.name,
        email: newMessage.email,
        status: newMessage.status,
        createdAt: newMessage.createdAt,
        confirmationEmailSent,
      },
    });

  } catch (error) {
    console.error("Create Message Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send message.",
    });
  }
};

module.exports = { createMessage };
