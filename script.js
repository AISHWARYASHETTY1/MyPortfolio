AOS.init();
document.addEventListener("DOMContentLoaded", function () {
  new Typed("#element", {
    strings: [
      "Web Designer",
      "Frontend Developer",
      "Java Full-Stack Developer",
      "Data Engineering",
      "Software Development",
    ],
    typeSpeed: 50,
  });
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());

  fetch("/send-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((res) => {
      console.log(res);
      window.alert("Message Sent Successfully!!");

      document.getElementById("contactForm").reset();
    })
    .catch((err) => {
      alert("❌ Failed to send message. Try again later.");
      console.error(err);
    });
});
