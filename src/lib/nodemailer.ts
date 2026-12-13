import nodemailer from "nodemailer"
const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.NODE_MAILER_USER, // 4.2
        pass: process.env.NODE_MAILER_APP_PASSWORD // 4.2
    }
})

export default transport

console.log("user:", process.env.NODE_MAILER_USER);
console.log("password length:", process.env.NODE_MAILER_APP_PASSWORD?.length);

transport.verify().then(
  () => console.log("SMTP ready"),
  (e) => console.log("SMTP failed:", e.message)
);