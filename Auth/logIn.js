function validation(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Email Validation
    if(email.trim()===""){
        alert("Enter the Email");
        return false;
    }
    if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9]{2,}$/.test(email)){
        alert("Enter the valid Email");
        return false;
    }

    // Password Valodation
    if(password.trim()===""){
        alert("Enter the Password");
        return false;
    }
    if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$!%&*]).{8,}$/.test(password)) {
    alert("Please enter a valid password");
    return false;
}
alert("LogIn Successfully");

}
document.getElementById("togglePassword").addEventListener("click", function () {

        let password = document.getElementById("password");

        if (password.type === "password") {
            password.type = "text";
            this.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            password.type = "password";
            this.classList.replace("fa-eye-slash", "fa-eye");
        }
    });