const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve the static HTML file
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "indi.html"));
});

app.use(express.static(path.join(__dirname)));

// Email route
app.post("/send-email", (req, res) => {
  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "aishwaryashetty667@gmail.com",
      pass: "accw yjro wqhl sgkj",
    },
  });

  const mailOptions = {
    from: email,
    to: "aishwaryashetty667@gmail.com",
    subject: `New message from ${name}`,
    text: message,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error(error);
      res.status(500).send("Error sending message");
    } else {
      console.log("Message sent: " + info.response);
      res.status(200).json({ responseCode: 1 });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
