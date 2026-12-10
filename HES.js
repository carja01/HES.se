let loggadIn = false;
let TrueFalse = false;
const LogIn = document.getElementById("LogIn");
LogIn.addEventListener("click", function() {
    window.location.href = "inloggning.html?loggadIn=";
});
const MainPage = document.getElementById("MainPage");
MainPage.addEventListener("click", function() {
    window.location.href = "HES.html?loggadIn=";
});
const inloggadRubrik= document.getElementById("inloggadRubrik");

    const Hyra = document.getElementById("Hyra");
    Hyra.addEventListener("click", function() {

        TrueFalse = sessionStorage.getItem("loggadIn");

        if (TrueFalse) {
            window.location.href = "hyra.html";
        }else{
            alert("Du måste logga in för att hyra en sparkcykel.");
        }
    });
    

