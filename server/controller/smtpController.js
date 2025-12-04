const nodemailer=require('nodemailer')
module.exports={sendEmail: async ({ to, subject, message }) => {
    try {
        const transport = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth: {
                user: "",
                pass: "",
            },
        });

        await transport.sendMail({
            from: "EZRENTUS <>",
            to,
            subject,
            text: message
        });

        console.log("Mail sent successfully");
        return true;

    } catch (error) {
        console.log("Mail Error:", error);
        return false;
    }
}}
