function  forgotpassword() {
    let email = document.getElementById("email").value;

    // Email Validation
    if (email.trim() === "") {
        alert("Enter the Email");
        return false;
    }
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9]{2,}$/.test(email)) {
        alert("Enter the valid Email");
        return false;
    }
    alert("Password reset link sent successfully!");

    document.getElementById("loginForm").reset();

    return false;



}