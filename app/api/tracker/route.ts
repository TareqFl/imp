import { NextRequest } from "next/server";
import nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";

const transport = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.G_mail,
    pass:
      process.env.G_AppPassword1 +
      " " +
      process.env.G_AppPassword2 +
      " " +
      process.env.G_AppPassword3 +
      " " +
      process.env.G_AppPassword4,
  },
} as SMTPTransport.Options);

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");
    const date = new Date().toLocaleString();
    await transport.sendMail({
      from: process.env.G_mail,
      to: ["tareq.fleyfel@gmail.com"],
      subject: `Your Client has opened the mail refID:${id}`,
      text: `Mail with ID:${id} has been opened\n DATE OPENED: ${date}`,
    });
    return Response.json({ message: `Gmail with ID:${id} has been opened` });
  } catch (error) {
    const err = error as Error;
    const { message } = err;
    return Response.json({ message });
  }
}
