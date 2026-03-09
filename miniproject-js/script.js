const form = document.getElementById("signup");
const error = document.getElementById("errormsg");
const success = document.getElementById("successmsg");
const toggle = document.getElementById("togglepwd");
const pwd = document.getElementById("pwd");

// Toggle password visibility
toggle.addEventListener("click", function(){
    if(pwd.type === "password"){
        pwd.type = "text";
    } else {
        pwd.type = "password";
    }
});

// Email validation function
function ValidateEmail(email) {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
}

// Form submit event
form.addEventListener("submit", async function(event){
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("pwd").value.trim();
     

    // Reset messages
    error.textContent = "";
    success.textContent = "";

    // Frontend validation
    if(name === ""){
        error.textContent = "Name is required!";
        return;
    }

    if(email === ""){
        error.textContent = "Email is required";
        return;
    } else if(!ValidateEmail(email)){
        error.textContent = "Enter a valid email";
        return;
    }

    if(password === ""){
        error.textContent = "Enter a password";
        return;
    } else if(password.length < 6){
        error.textContent = "Password must be at least 6 characters";
        return;
    } else if(password[0] !== password[0].toUpperCase()){
        error.textContent = "First letter should be capital";
        return;
    }

    // Send data to backend API
    try {
        const response = await fetch("http://localhost:3000/api/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if(response.ok){
            success.textContent = data.message || "Form Submitted Successfully!";
            error.textContent="";
            form.reset();
        } else {
            error.textContent = data.message || "Something went wrong";
            success.textContent="";
        }

    } catch(err) {
        error.textContent = "Network Error! Could not submit form";
        console.error(err);
        success.textContent="";
    }
});