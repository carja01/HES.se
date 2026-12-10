const button1 = document.getElementById("button1");
let TidKvar1 = document.getElementById("TidKvar1");
let TotaltPris1 = document.getElementById("TotaltPris1");

let pris1 = 0;
let tid1 = 0;
let FirstBuy1 = null;

button1.addEventListener("click", function() {
    pris1 += 20;
    tid1 += 10*60;

    TidKvar1.textContent = "Tid Kvar:" + tid1 + "sekunder";
    TotaltPris1.textContent = "Totalt Pris:" + pris1 + " kr";

    FirstBuy1 = 0;

let TaBortTid1 = setInterval(function() {
    if (FirstBuy1 === 0) {
        
        tid1 = tid1-1;
        TidKvar1.textContent = "Tid Kvar:" + tid1 + "sekunder";
    }
    else{
        TidKvar1.textContent = "Tid Kvar:" + tid1 + "sekunder";
    }
}, 1000);


});






const button2 = document.getElementById("button2");
let TidKvar2 = document.getElementById("TidKvar2");
let TotaltPris2 = document.getElementById("TotaltPris2");

let pris2 = 0;
let tid2 = 0;
let FirstBuy2 = null;

button2.addEventListener("click", function() {
    pris2 += 50;
    tid2 += 10*60;

    TidKvar2.textContent = "Tid Kvar:" + tid2 + "sekunder";
    TotaltPris2.textContent = "Totalt Pris:" + pris2 + " kr";

    FirstBuy2 = 0;

let TaBortTid2 = setInterval(function() {
    if (FirstBuy2 <= 0) {
        
        tid2 = tid2-1;
        TidKvar2.textContent = "Tid Kvar:" + tid2 + "sekunder";
    }
    else{
        TidKvar2.textContent = "Tid Kvar:" + tid2 + "sekunder";
    }
}, 1000);

});








const button3 = document.getElementById("button3");
let TidKvar3 = document.getElementById("TidKvar3");
let TotaltPris3 = document.getElementById("TotaltPris3");

let pris3 = 0;
let tid3 = 0;
let FirstBuy3 = null;

button3.addEventListener("click", function() {
    pris3 += 120;
    tid3 += 10*60;

    TidKvar3.textContent = "Tid Kvar:" + tid3 + "sekunder";
    TotaltPris3.textContent = "Totalt Pris:" + pris3 + " kr";

    FirstBuy3 = 0;

    let TaBortTid3 = setInterval(function() {
    if (FirstBuy3 <= 0) {
        
        tid3 = tid3-1;
        TidKvar3.textContent = "Tid Kvar:" + tid3 + "sekunder";
    }
    else{
        TidKvar3.textContent = "Tid Kvar:" + tid3 + "sekunder";
    }
}, 1000);

});

