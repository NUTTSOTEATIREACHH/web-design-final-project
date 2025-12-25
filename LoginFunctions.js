const submit = document.getElementById('submit');

submit.addEventListener("click", check);

function check() {
    let user = document.getElementById('user').value;
    let password = document.getElementById('PW').value;

    if (user === "User" && password === "123") {
        window.location.href = "./LoggedIn/index.html";
    } else {
        alert("Invaild Username and/or Password");     
    }
}