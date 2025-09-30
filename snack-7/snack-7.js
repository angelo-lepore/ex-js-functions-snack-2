/* Crea una funzione che ferma un timer dopo un certo tempo
Scrivi una funzione eseguiEferma che accetta un messaggio, un tempo di avvio e un tempo di stop.
Il messaggio deve essere stampato a intervalli regolari, ma si deve fermare dopo il tempo di stop. */

function eseguiEferma(message, start, stop) {
  const stampaMessaggio = setInterval(() => {
    console.log(message);
  }, start);

  setTimeout(() => {
    clearInterval(stampaMessaggio);
  }, stop);
}

eseguiEferma("Ciao", 1000, 8000);
