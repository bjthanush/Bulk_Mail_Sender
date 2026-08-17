require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "thanush@ncompass.inc",
    pass: "haxoadmnphihwrbi",
  },
});

async function sendEmail(){
    const info = await transporter.sendMail({
    from: '"From Name" <srujan2004ns@gmail.com>',
    to: "thanushclever24@gmail.com",
    subject: "Subject here",
    text: "text here", 
    html: "<b>html here</b><h1>Header</h1>", 
  });
}
sendEmail();