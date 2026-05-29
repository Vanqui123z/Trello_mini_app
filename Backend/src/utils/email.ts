import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.USER_EMAIL,
    pass: process.env.PASS_EMAIL,

  },
});

const sendVerificationCode = async (to: string, code: string) => {
  const mailOptions = {
    from: process.env.USER_EMAIL,
    to,
    subject: "Your Verification Code of Trello",
    text: `Your verification code is: ${code}`
  };

  await transporter.sendMail(mailOptions);
}

const sendInviteEmail = async (
  to: string,
  inviteLink: string,
  boardName: string
) => {
  const mailOptions = {
    from: process.env.USER_EMAIL,
    to,
    subject: `Invitation to join ${boardName}`,
    html: `
      <h2>You are invited to join board: ${boardName}</h2>

      <p>Click the button below to join:</p>

      <a
        href="${inviteLink}"
        style="
          background:#0d6efd;
          color:white;
          padding:12px 20px;
          text-decoration:none;
          border-radius:6px;
          display:inline-block;
        "
      >
        Join Board
      </a>

      <p>If button doesn't work:</p>

      <p>${inviteLink}</p>
    `
  };

  await transporter.sendMail(mailOptions);
}

export {  sendVerificationCode,  sendInviteEmail}