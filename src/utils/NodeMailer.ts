import nodemailer from "nodemailer";
import { getEnvironmentVariables } from "../environments/environment";
import "dotenv/config"

export class NodeMailer {
  private static initiateTransport() {
    // const { user, pass } = getEnvironmentVariables().gmail_auth;

    // console.log("user:", JSON.stringify(user));
    // console.log("pass length:", pass?.length);
    // if (!user || !pass) {
    //   throw new Error("Gmail credentials are missing. Check your .env file.");
    // }

    return nodemailer.createTransport({
      // service: "gmail",
      // auth: { user, pass },
      // auth : {
      //   api_key : getEnvironmentVariables.sendgrind.api_key
      // }
    });
  }

  static async sendMail(data: { to: string[]; subject: string; html: string }) {
    // const { user } = getEnvironmentVariables().gmail_auth;

    // const info = await NodeMailer.initiateTransport().sendMail({
    //   from: process.env.GMAIL_USER,
    //   to: data.to,
    //   subject: data.subject,
    //   html: data.html,
    // });

    // console.log("Mail result:", info.accepted, info.rejected, info.response);
    // return info;
  }
}
//Mailersend
//   private static InitiateTransport() {
//     return new MailerSend({
//       apiKey: process.env.MAILERSEND_API_KEY as string,
//     });
//   }
//   static async sendMail(data: { to: string[]; subject: string; html: string }) {
//     const from = process.env.MAILERSEND_FROM_EMAIL as string;
//     if (!from) throw new Error("MAILERSEND_FROM_EMAIL is not set");

//     const emailParams = new EmailParams()
//       .setFrom(new Sender(from, process.env.MAILERSEND_FROM_NAME || "App"))
//       .setTo(data.to.map((email) => new Recipient(email)))
//       .setSubject(data.subject)
//       .setHtml(data.html);

//     return NodeMailer.InitiateTransport().email.send(emailParams);
//   }
