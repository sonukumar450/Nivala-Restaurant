function validation() {
    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let email = document.getElementById("email").value;
    let pnumber = document.getElementById("pnumber").value;
    let username = document.getElementById("username").value;
    let createpassword = document.getElementById("createpassword").value;
    let confirmpassword = document.getElementById("confirmpassword").value;


    // firstname validation
    if (fname.trim() === "") {
        alert("Enter the firstname");
        return false;
    }
    if (!/^[A-Za-z]+$/.test(fname)) {
        alert("Enter the valid fname");
        return false;
    }

    // lastname validation
    if (lname.trim() === "") {
        alert("Enter the lastname");
        return false;
    }
    if (!/^[A-Za-z]+$/.test(lname)) {
        alert("Enter the valid lname");
        return false;
    }

    // email validation
    if (email.trim() === "") {
        alert("Enter the email");
        return false;
    }
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9]{2,}$/.test(email)) {
        alert("Enter the valid email");
        return false;
    }

    // phoneNumber validation
    if (pnumber.trim() === "") {
        alert("Enter the pnumber");
        return false;
    }
    if (!/^[6-9][0-9]{9}$/.test(pnumber)) {
        alert("Enter the valid pnumber");
        return false;
    }

    // usrename validation
    if (username.trim() === "") {
        alert("Enter the username");
        return false;
    }
    if (!/^[A-Za-z0-9]{6,}$/.test(username)) {
        alert("Enter the valid username");
        return false;
    }

    // createpassword validation
    if (createpassword.trim() === "") {
        alert("Enter the Correctpassword");
        return false;
    }
    if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$!%&*]).{8,}$/.test(createpassword)) {
        alert("Please enter a valid password");
        return false;
    }

    // confirmpassword validation
    if (confirmpassword.trim() === "") {
        alert("Enter the confirm password");
        return false;
    }

    if (confirmpassword !== createpassword) {
        alert("Password does not match");
        return false;
    }


    

    alert("Account Created Successfully");

    document.getElementById("loginForm").reset();

    return false;
 





}

     // Create Password Show/Hide
    document.getElementById("toggleCreatePassword").addEventListener("click", function () {

        let password = document.getElementById("createpassword");

        if (password.type === "password") {
            password.type = "text";
            this.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            password.type = "password";
            this.classList.replace("fa-eye-slash", "fa-eye");
        }
    });


    // Confirm Password Show/Hide
    document.getElementById("toggleConfirmPassword").addEventListener("click", function () {

        let password = document.getElementById("confirmpassword");

        if (password.type === "password") {
            password.type = "text";
            this.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            password.type = "password";
            this.classList.replace("fa-eye-slash", "fa-eye");
        }
    });