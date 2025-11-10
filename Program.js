//
// lager variablene
//
let spor = 1; //antall spor;
let tog = 0; //antall tog;
let kr = 0; //kr
let toglinjer = 0;

//
// er koden som kjøres når vi starter programmet
//

document.getElementById("antallSporTekst").textContent = spor;
document.getElementById("antalltogtekst").textContent = tog;
document.getElementById("visertoglinjer").innerText = toglinjer;

//
// lager funksjonene
//

function bygg() {
  spor = spor + 1;
  penger = penger - 10;
  skjekketoglinjer();
  document.getElementById("antallSporTekst").textContent = spor;
}

function oppgrader() {
  tog = tog + 1;
  pebger = penger - 10;
  skjekketoglinjer();
  document.getElementById("antalltogtekst").textContent = tog;
}

function skjekketoglinjer() {
  let minst = Math.min(spor / 25, tog / 5);
  toglinjer = Math.floor(minst);
  document.getElementById("visertoglinjer").innerText = toglinjer;
}

/*
function navn() {
  verdi = verdi + 1;
  document.getElementById("navnpaaID").textContent = verdi;
}*/
// spor++ øker variabelen med 1 uansett
// spor = spor + 3 øker variabelen med angitt verdi
// spor + = 4 øker variabelen med angitt verdi
