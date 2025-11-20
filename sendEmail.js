const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text)=>{
    const transporter = nodemailer.createTransport({
        service: 'Gmail',
        auth: {
            user: 'anjalianjali06149@gmail.com',
            pass: 'izpo duui jfqc zzdi'
        },
    });

    const mailOptions = {
        from: 'anjalianjali06149@gmail.com',
        to,
        subject,
        text,
    };
    await transporter.sendMail(mailOptions);
};

module.exports = {sendEmail}