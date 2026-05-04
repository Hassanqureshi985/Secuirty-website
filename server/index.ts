import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Email Transporter Configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use an App Password for Gmail
  },
});

app.post('/api/contact', async (req, res) => {
  const { company, contactPerson, region, requirement } = req.body;

  console.log('Received Enquiry:', { company, contactPerson, region, requirement });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: 'imranalam7@hotmail.com',
    subject: `New Security Service Enquiry from ${company}`,
    text: `
      New Enquiry Received:
      
      Company: ${company}
      Contact Person: ${contactPerson}
      Region: ${region}
      Requirement: ${requirement}
      
      -- Sent from Quick Action Security Services Portal
    `,
  };

  const isPlaceholder = process.env.EMAIL_USER === 'your-email@gmail.com' || process.env.EMAIL_PASS === 'your-app-password';

  try {
    if (!isPlaceholder && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: 'Enquiry received and email sent successfully.' });
    } else {
      console.log('--- SIMULATED EMAIL ---');
      console.log('To: imranalam7@hotmail.com');
      console.log('Subject:', mailOptions.subject);
      console.log('Body:', mailOptions.text);
      console.log('-----------------------');
      res.status(200).json({ message: 'Enquiry received (Simulation Mode).' });
    }
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Error processing enquiry.' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
