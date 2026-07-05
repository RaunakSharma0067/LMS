const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "anshulsharma0067@gmail.com",
        pass: "avxbsizilypxzpis"
    }
});

module.exports = transporter;