/* Crea un contatore automatico con setInterval
Definisci una funzione creaContatoreAutomatico che accetta un intervallo di
tempo e restituisce una funzione che avvia un setInterval, incrementando un contatore e stampandolo. */

function creaContatoreAutomatico(interval) {
  let counter = 0;
  return setInterval(() => {
    counter++;
    console.log(counter);
  }, interval);
}
const counter = creaContatoreAutomatico(1000);

setTimeout(() => {
  clearInterval(counter);
}, 10000);
