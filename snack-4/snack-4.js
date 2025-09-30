/* Crea un generatore di funzioni creaTimer
Scrivi una funzione creaTimer che accetta un tempo (in ms) e restituisce una
nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!". */

function creaTimer(ms) {
  setTimeout((ms) => {
    console.log("Tempo Scaduto!");
  }, ms);
}

creaTimer(3000);
