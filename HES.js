const LogIn = document.getElementById("LogIn");
LogIn.addEventListener("click", function() {
    window.location.href = "inloggning.html";
});
const MainPage = document.getElementById("MainPage");
MainPage.addEventListener("click", function() {
    window.location.href = "HES.html";
});
const inloggadRubrik= document.getElementById("inloggadRubrik");

const loggadIn = false;


const loginButton = document.getElementById("loginButton");
loginButton.addEventListener("click", function() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;


    if (username == "test" && password == "hej123") {
        window.location.href = "inloggad.html";
        loggadIn = true ;
            }

        else{
            alert("Fel användarnamn eller lösenord. Försök igen.");
        }
    });