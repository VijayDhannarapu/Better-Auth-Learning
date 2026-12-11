
import transport from "@/lib/nodemailer"

export async function SendMailAction({
    to,
    subject,
    meta
}: {
    to: string,
    subject: string,
    meta: {
        description: string,
        link: string
    }
}) {
    const styles = {
        container:
            "max-width:500px;margin:20px auto;padding:20px;border:1px solid #ddd;border-radius:6px;",
        heading: "font-size:20px;color:#333;",
        paragraph: "font-size:16px;",
        link: "display:inline-block;margin-top:15px;padding:10px 15px;background:#007bff;color:#fff;text-decoration:none;border-radius:4px;",
    };
    const mailOptions = {
        from: process.env.NODE_MAILER_USER,
        to,
        subject: `Better-Auth ${subject}`,
        html: `
            <div style = "${styles.container}">
                <h1 style = "${styles.heading}">${subject}</h1> 
                <p style = "${styles.paragraph}">${meta.description}</p>
                <a style = "${styles.link}" href="${meta.link}">Click Here</a>
            </div>
        `
    }

    try {
        await transport.sendMail(mailOptions)
        return { success: true }
    } catch (error) {
        console.log("sending mail: ", error);
        return { success: false }

    }
}