
    const params = new URLSearchParams(window.location.search);
    const Välkommen = document.getElementById("Välkommen");
    const username = params.get("username");
    const loggadIn = params.get("loggadIn");

    Välkommen.textContent = "Välkommen, " + username + "!";

    
    

    