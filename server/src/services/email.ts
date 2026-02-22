import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendOTP = async (email: string, otp: string) => {
    await transporter.sendMail({
        from: '"EduSlide Pro" <noreply@yeahzz.in>',
        to: email,
        subject: "Your OTP Verification Code",
        text: `Your OTP is ${otp}. It expires in 10 minutes.`,
        html: `<b>Your OTP is ${otp}</b><p>It expires in 10 minutes.</p>`,
    });
};
