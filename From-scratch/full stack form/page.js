
const form = document.getElementById("signupfrom");
form.addEventListener("submit",function(event){
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const cnfpassword = document.getElementById("cnf-password").value;
    const message = document.getElementById("message");

    if(name.length  < 2){
        message.style.color = "red";
        message.textContent = "Name must contain at least 2 characters";

        return; 
    }
    if(password !== cnfpassword){
        message.style.color = "red";
        message.textContent = "password do not match"

        return;
    }
    if(email.length < 12){
        message.style.color = "red";
        message.textContent ="Enter valid Email";

        return;
    }

    message.style.color = "green";
    message.textContent = "Signup successfull";

    form.reset();

});

// form 
// nmae 
// email 
// pass 
// cnf pass 
// message 
// condition - name
// condition - pass 


