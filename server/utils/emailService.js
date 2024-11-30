const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text) => {
  const transporter = nodemailer.createTransport({
    service: "Gmail", // Use your preferred email service
    auth: {
      user: "bopw2003@gmail.com", // Replace with your email
      pass: "leaving for now", // Replace with your email password or app-specific password
    },
  });

  const mailOptions = {
    from: "bopw2003@gmail.com", // Sender address
    to, // Recipient's email
    subject, // Subject line
    text, // Plain text body
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${to}`);
  } catch (error) {
    console.error(`Error sending email to ${to}:`, error);
    throw error;
  }
};

module.exports = sendEmail;
