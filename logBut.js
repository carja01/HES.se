
    loggadIn;

    const loginButton = document.getElementById("loginButton");
    
    const params = new URLSearchParams(window.location.search);

    loginButton.addEventListener("click", function() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if (username == "test" && password == "hej123") {

        sessionStorage.setItem("loggadIn", "true")

        window.location.href = "inloggad.html?username=" + encodeURIComponent(username);
    }
        else{
            alert("Fel användarnamn eller lösenord. Försök igen.");
        }
    });