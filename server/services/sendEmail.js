import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.myEmail,
    pass: process.env.password,
  },
});

export async function sendMail(mail , token) {
  const info = await transporter.sendMail({
    to: mail,
    subject: "Hello ✔",
    text: "Confirm Email please in our app", 
    html: `<a href="http://localhost:5173/confirmEmail/${token}">Confirm Email</a>`,
  });

}

export async function sendMailToResetPass(mail , token) {
  const info = await transporter.sendMail({
    to: mail,
    subject: "Hello ✔",
    text: "Confirm Email please in our app", 
    html: `<a href="http://localhost:5173/resetPass/${token}">Confirm Email to reset password</a>`,
  });
}