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
    const { to }: { to: Array<string> } = await request.json();

    const result = await transport.sendMail({
      from: process.env.G_mail,
      to,
      subject: "IMP Studio New Task",
      text: "Hello theres a new Task for you head over to the dashboard to check it out!.",
    });
    return Response.json(result.accepted);
  } catch (error) {
    const err = error as Error;
    const { message } = err;
    return Response.json({ message });
  }
}
