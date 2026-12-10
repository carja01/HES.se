
    const params = new URLSearchParams(window.location.search);
    const Välkommen = document.getElementById("Välkommen");
    const username = params.get("username");

    Välkommen.textContent = "Välkommen, " + username + "!";

    
    

    