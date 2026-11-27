import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER || "vishal050506@gmail.com",
        pass: process.env.EMAIL_PASS || "xpnpztkwxnwjbdus",
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${process.env.EMAIL_USER || "vishal050506@gmail.com"}>`,
      to: "vishal050506@gmail.com",
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f5; color: #18181b;">
          <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 24px; border-radius: 8px; border: 1px solid #e4e4e7;">
            <h2 style="color: #2563eb; margin-top: 0;">New Contact Form Submission</h2>
            <p style="margin: 8px 0;"><strong>Sender Name:</strong> ${name}</p>
            <p style="margin: 8px 0;"><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 20px 0;" />
            <p style="margin: 8px 0;"><strong>Message:</strong></p>
            <div style="white-space: pre-wrap; background: #f8fafc; padding: 14px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 14px; line-height: 1.6;">${message}</div>
          </div>
        </div>
      `,
    });

    return res.status(200).json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Nodemailer Error:", error);
    return res.status(500).json({ error: "Failed to send email. Please try again later." });
  }
}
