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

export async function POST(request: Request) {
  try {
    const { to } = (await request.json()) as { to: Array<string> };

    const result = await transport.sendMail({
      from: process.env.G_mail,
      to,
      subject: "IMP Studio New Client Request",
      text: "Hello theres a new Client Request",
    });
    return Response.json(result.accepted);
  } catch (error) {
    const err = error as Error;
    const { message } = err;
    return Response.json({ message });
  }
}
