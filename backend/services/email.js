import nodemailer from 'nodemailer';
import config from "../config/env/index.js"
import { AppError } from '../utils/app-error.js';

const transporter = nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    auth: {
        user: config.email.username, 
        pass: config.email.password, 
    },
});

const sendEmail = async (to, subject, body) => {
    const mailOptions = {
        from: '"Talent Glow" <no-reply@talentglow.com>', 
        to, 
        subject, 
        text: body, 
    };
    console.log("mail options",mailOptions);
    
    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Error sending email:', error.message);
        throw new AppError('Failed to send email',400);
    }
};

export default sendEmail