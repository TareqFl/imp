import nodemailer from "nodemailer";
import Mail, { Attachment } from "nodemailer/lib/mailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";

const transport = nodemailer.createTransport({
  service: "Gmail",
  // host: "smtp.gmail.com",
  // port: 465,
  // secure: true,
  // auth: {
  //   user: process.env.G_mail,
  pass:
    process.env.G_AppPassword1 +
    " " +
    process.env.G_AppPassword2 +
    " " +
    process.env.G_AppPassword3 +
    " " +
    process.env.G_AppPassword4,
  // },
  // auth: {
  //   user: "tareq.fleyfel@gmail.com",
  //   pass: "bfgp cjbs uilj ielo",
  // },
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

type SendEmailTo = {
  from: Mail.Address;
  to: Array<Mail.Address>;
  subject: string;
  message: string;
  attachments: Array<Attachment>;
};

const sendEmail = async (msg: SendEmailTo) => {
  const { from, subject, message, to, attachments } = msg;
  return await transport.sendMail({
    from,
    to,
    subject,
    // html:message,
    text: message,
    attachments,
  });
};

export async function POST(request: Request) {
  // const formData = await request.formData();
  // const name = formData.get("name");
  // const attachment = formData.get("attachment") as File;

  // const sender = {
  //   name: "Internation Media P",
  //   address: "tareq.fleyfel@gmail.com",
  // };

  // const receipient = [
  //   {
  //     name: "John Doe",
  //     address: "tareq.fleyfel@gmail.com",
  //   },
  // ];

  try {
    // const arrayBuffer = await attachment.arrayBuffer();
    // const content = Buffer.from(arrayBuffer);
    // const result = await sendEmail({
    //   from: sender,
    //   to: receipient,
    //   subject: "Welcome to nodemailer",
    //   message: "lablabbslasdladblaks",
    //   // attachments: [
    //   //   {
    //   //     filename: attachment.name,
    //   //     contentType: attachment.type,
    //   //     // content,
    //   //     content:
    //   //       "https://raw.githubusercontent.com/TareqFl/samples_data/main/Podcast.wav",
    //   //   },
    //   // ],
    // });

    // return Response.json(result.accepted);

    const result = await transport.sendMail({
      from: "tareq.fleyfel@gmail.com",
      to: "tareq.fleyfel@gmail.com",
      subject: "New Client Request",
      // html:message,
      text: "Hello theres a new Client Request",
    });
    return Response.json(result.accepted);
  } catch (error) {
    const err = error as Error;
    const { message } = err;
    return Response.json({ message });
  }
}
