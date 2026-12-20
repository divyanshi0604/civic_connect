const API = "http://localhost:5000/api";

async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();

  console.log(data); // 👈 ADD THIS

  alert("Registered successfully!");
  window.location.href = "login.html";
}
