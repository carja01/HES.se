const loggadIn = false;
const LogIn = document.getElementById("LogIn");
LogIn.addEventListener("click", function() {
    window.location.href = "inloggning.html?loggadIn=" + encodeURIComponent(loggadIn);
});
const MainPage = document.getElementById("MainPage");
MainPage.addEventListener("click", function() {
    window.location.href = "HES.html?loggadIn=" + encodeURIComponent(loggadIn);
});
const inloggadRubrik= document.getElementById("inloggadRubrik");

    const Hyra = document.getElementById("Hyra");
    Hyra.addEventListener("click", function() {
        if (loggadIn == true) {
            window.location.href = "hyra.html";
        }else{
            alert("Du måste logga in för att hyra en sparkcykel.");
        }
    });
    

