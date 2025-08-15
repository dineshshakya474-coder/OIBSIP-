function showLogin() {
    document.getElementById("registerDiv").classList.add("hidden");
    document.getElementById("loginDiv").classList.remove("hidden");
}

function showRegister() {
    document.getElementById("loginDiv").classList.add("hidden");
    document.getElementById("registerDiv").classList.remove("hidden");
}

function register() {
    let username = document.getElementById("regUsername").value;
    let password = document.getElementById("regPassword").value;

    if (username && password) {
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);
        alert("Registration successful! You can now log in.");
        showLogin();
    } else {
        alert("Please fill all fields.");
    }
}

function login() {
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if (username === storedUser && password === storedPass) {
        document.getElementById("loginDiv").classList.add("hidden");
        document.getElementById("securedPage").classList.remove("hidden");
    } else {
        alert("Invalid username or password!");
    }
}

function logout() {
    document.getElementById("securedPage").classList.add("hidden");
    document.getElementById("loginDiv").classList.remove("hidden");
}
