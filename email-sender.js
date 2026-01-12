// email-sender.js
const nodemailer = require("nodemailer");

// Replace with your Gmail credentials
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "YOUR_EMAIL@gmail.com",
    pass: "YOUR_EMAIL_PASSWORD", // or app password if 2FA is on
  },
});

const mailOptions = {
  from: "YOUR_EMAIL@gmail.com",
  to: "YOUR_EMAIL@gmail.com",  // sending to yourself
  subject: "Test Email from Node.js",
  text: "Hello! This is a test email from Node.js",
};

// Send the email
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("Email sent:", info.response);
  }
});
