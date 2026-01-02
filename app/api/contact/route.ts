import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

function getEnv(name: string) {
  return process.env[name] || "";
}

export async function POST(req: NextRequest) {
  const { name, email, goal, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  const host = getEnv("SMTP_HOST");
  const port = Number(getEnv("SMTP_PORT") || 587);
  const user = getEnv("SMTP_USER");
  const pass = getEnv("SMTP_PASS");
  const to = getEnv("CONTACT_TO") || "rohan.s2603@gmail.com";

  if (!host || !user || !pass) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });

  const safeGoal = goal ? `\nGoal: ${goal}` : "";
  const text = `New contact request\n\nName: ${name}\nEmail: ${email}${safeGoal}\n\nMessage:\n${message}\n`;

  await transporter.sendMail({
    to,
    from: `BoxSystem Performance <${user}>`,
    replyTo: email,
    subject: `New contact request from ${name}`,
    text
  });

  return NextResponse.json({ ok: true });
}
