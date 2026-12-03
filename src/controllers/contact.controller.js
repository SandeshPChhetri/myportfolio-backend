import { envs } from "../config/envConfig.js";
// import { transporter } from "../config/mailer.js";
import { resend } from "../config/mailer_resend.js";

const sendContactEmail = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // 1. Validate the submitted data
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid input.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields are too long.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // 2. Configure the email
    const mailOptions = {
      // from: envs.user,
      from: envs.email_from,
      to: envs.receiver,
      replyTo: cleanEmail,
      subject: `Portfolio message from ${cleanName}`,
      text: `Name: ${cleanName} Email: ${cleanEmail} Message:${cleanMessage}`,
    };

    
    // 3. Send the email
    // await transporter.sendMail(mailOptions);
    const {data,error} = await resend.emails.send(mailOptions);
    if(error){
      console.error("resend email send error:",error);
      return res.status(502).json({
        success:false,
        message: "Unable to send your message. Please try again later."
      });
    }
    console.log("Email sent:",data.id);

    // 4. Send success response
    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Email sending failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send your message. Please try again later.",
    });
  }
};

export {sendContactEmail};