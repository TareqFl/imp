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
    const form = await request.formData();

    const unparsedTo = form.get("to") as string;
    const to = JSON.parse(unparsedTo);
    const text = form.get("text") as string;
    const subject = form.get("subject") as string;

    const attachment = form.get("audio") as File;

    if (!attachment) {
      return Response.json(
        { message: "Attachment was not fully sent, please try again" },
        { status: 400 }
      );
    }

    const arrbuffer = await attachment.arrayBuffer();
    const content = Buffer.from(arrbuffer);
    const result = await transport.sendMail({
      from: process.env.G_mail,
      to,
      subject,
      text,
      attachments: [
        {
          filename: attachment.name,
          content,
          contentType: attachment.type,
        },
      ],
    });
    return Response.json(result.accepted);
  } catch (error) {
    const err = error as Error;
    const { message } = err;
    return Response.json({ message }, { status: 400 });
  }
}
