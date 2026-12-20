const API = "http://localhost:5000/api";
console.log("JS Loaded");
async function login() {
  console.log("Login clicked");

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  console.log(data);

  if (data.token) {
    localStorage.setItem("token", data.token);
    alert("Login successful ");
    window.location.href = "dashboard.html";
  } else {
    alert("Login failed ");
  }
}


async function register() {
  console.log("Register button clicked"); 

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

  console.log(data); 

  alert("Registered successfully!");
}
