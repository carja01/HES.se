
    const loginButton = document.getElementById("loginButton");
    loginButton.addEventListener("click", function() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

const params = new URLSearchParams(window.location.search);

const loggadIn = params.get("loggadIn");

    if (username == "test" && password == "hej123") {
        window.location.href = "inloggad.html?username=" + encodeURIComponent(username)+ "&loggadIn=" + encodeURIComponent(true);
    }
        else{
            alert("Fel användarnamn eller lösenord. Försök igen.");
        }
    });