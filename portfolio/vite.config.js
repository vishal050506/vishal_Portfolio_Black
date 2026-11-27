import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import nodemailer from "nodemailer";

function contactApiPlugin() {
  return {
    name: "contact-api-plugin",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method === "POST" && req.url === "/api/contact") {
          let body = "";
          req.on("data", (chunk) => {
            body += chunk;
          });
          req.on("end", async () => {
            try {
              const { name, email, message } = JSON.parse(body || "{}");
              if (!name || !email || !message) {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json");
                res.end(
                  JSON.stringify({ error: "Name, email, and message are required." })
                );
                return;
              }

              const env = loadEnv("", process.cwd(), "");
              const user = env.EMAIL_USER || "vishal050506@gmail.com";
              const pass = env.EMAIL_PASS || "xpnpztkwxnwjbdus";

              const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                  user,
                  pass,
                },
              });

              await transporter.sendMail({
                from: `"Portfolio Contact Form" <${user}>`,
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

              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  success: true,
                  message: "Email sent successfully!",
                })
              );
            } catch (error) {
              console.error("Vite Contact API Error:", error);
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({ error: "Failed to send email. Please try again." })
              );
            }
          });
          return;
        }
        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), contactApiPlugin()],
});
