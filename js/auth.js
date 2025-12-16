function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const msg = document.getElementById("registerError");
  msg.innerHTML = ""; 

  if (!name || !email || !password) {
    msg.textContent = "All fields are required!";
    msg.className = "error-msg";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    msg.textContent = "Invalid email format!";
    msg.className = "error-msg";
    return;
  }

  const pwdPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
  if (!pwdPattern.test(password)) {
    msg.innerHTML = `
      Password must contain:<br>
      - At least 8 characters<br>
      - 1 uppercase<br>
      - 1 lowercase<br>
      - 1 number<br>
      - 1 special character (!@#$%^&*)
    `;
    msg.className = "error-msg";
    return;
  }

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  msg.textContent = "Account created successfully!";
  msg.className = "text-success";
  setTimeout(() => window.location.href = "login.html", 1500);
}

function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const msg = document.getElementById("loginError");
  msg.innerHTML = "";

  const user = JSON.parse(localStorage.getItem("user"));

  if (!email || !password) {
    msg.textContent = "Both fields are required!";
    msg.className = "error-msg";
    return;
  }

  if (user && user.email === email && user.password === password) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    msg.textContent = "Invalid credentials!";
    msg.className = "error-msg";
  }
}
