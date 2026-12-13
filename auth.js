const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

// SIGN UP
if (signupForm) {

    signupForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("message");

        if (password.length < 8) {
            message.textContent = "Password must be at least 8 characters.";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        const users = JSON.parse(localStorage.getItem("auramart_users")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            message.textContent = "Account already exists. Please login.";
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("auramart_users", JSON.stringify(users));

        alert("Account created successfully!");

        window.location.href = "login.html";
    });
}


// LOGIN
if (loginForm) {

    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        const users = JSON.parse(localStorage.getItem("auramart_users")) || [];

        const user = users.find(user =>
            user.email === email && user.password === password
        );

        if (user) {

            localStorage.setItem("auramart_currentUser", JSON.stringify({
                name: user.name,
                email: user.email
            }));

            alert("Welcome to AuraMart, " + user.name + "!");

            window.location.href = "index.html";

        } else {
            message.textContent = "Invalid email or password!";
        }
    });
}