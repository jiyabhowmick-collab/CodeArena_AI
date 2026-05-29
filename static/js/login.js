const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    const email = document.querySelector('input[name="email"]').value.trim();
    const password = document.querySelector('input[name="password"]').value.trim();

    if (email === "" || password === "") {
      e.preventDefault();
      alert("Please fill all fields");
    }
    // When both fields are filled, allow the form to submit to Flask.
  });
}