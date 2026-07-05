const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAILSENDINGID,
        pass: process.env.NODEMAILER
    }
});

module.exports = transporter;