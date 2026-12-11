let ciekawostki = [];

$(document).ready(function(){
  $.ajax({
    url: "dane/ciekawostki.json",
    dataType: "json",
    success: function (data){
      ciekawostki = data;
    },
  });
});

let ostatniaCiekawostka = -1;

$(document).on("click", "#kraje-ciekawostka-przycisk", () => {
  let losowa;
  do {
    losowa = Math.floor(Math.random() * ciekawostki.length);
  } while (losowa === ostatniaCiekawostka);
  ostatniaCiekawostka = losowa;
  document.getElementById("kraje-ciekawostka-tekst").textContent = ciekawostki[losowa].kraj + ": " + ciekawostki[losowa].tekst;
});