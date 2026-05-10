let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("registerForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = {
        name: name,
        email: email,
        password: password
    };

    // Push into array
    users.push(user);

    // Store in local storage
    localStorage.setItem("users", JSON.stringify(users));

    // AJAX POST Method
    let xhr = new XMLHttpRequest();

    xhr.open("POST", "http://localhost:3000/register", true);

    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onreadystatechange = function(){

        if(xhr.readyState === 4 && xhr.status === 200){

            alert("Registration Successful");

            document.getElementById("registerForm").reset();
        }
    };

    xhr.send(JSON.stringify(user));

});