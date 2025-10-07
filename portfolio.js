let menu = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  menu.classList.toggle("bx-x");
  navbar.classList.toggle("active");
}
window.onscroll = () => {
  menu.classList.remove("bx-x");
  navbar.classList.remove("active");
}

// const form=document.getElementById("contactForm");

// form.addEventListener("submit",function(event){
//     event.preventDefault();

// const name = document.getElementById('name').value.trim();
//     const email = document.getElementById('email').value.trim();
//     const message = document.getElementById('message').value.trim();

//     if (name === "" || email === "" || message === "") {
//       alert(" Please fill all fields before sending.");
//     } else {
//       alert("✅ Message sent successfully!");
//       form.reset();
// }});

function sendMail() {
  var parqms = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value

  }


  const serviceID = "service_ptecmqa";
  const templateID = "template_oy00lwi";

  emailjs.send(serviceID, templateID, parqms)
    .then((res) => {
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("message").value = "";
      console.log(res);
      alert("your message sent succesfully");

    })
    .catch((err) => console.log(err));
}
