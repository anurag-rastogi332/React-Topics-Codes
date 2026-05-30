import express from 'express'
import nodemailer from 'nodemailer'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config();
const app = express();

// backend ko frontend se baat krne ke liye middleware 

app.use(cors());
app.use(express.json());

app.post("/send-mail", async (req, res) => {
    try {
        const { email, message } = req.body;
        const Transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            }
        });

        await Transporter.sendMail({
            from: "anuragrastogi675@gmail.com",
            to: email,
            subject: "test email",
            text: message
        })

        res.json({
            message: "email send successfully",
            success: true
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "failed to sent email"
        })
    }
})


const port = process.env.PORT || 5000;

app.listen(5000, () => {
    console.log(`server is running on port ${port}`);
})