function startGaleria() {
  if (!document.getElementById("intro-galeria")) return;

  fetch("dane/galeria.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Błąd odpowiedzi");
      }
      return response.json();
    })
    .then((data) => {
      document.getElementById("intro-galeria").innerHTML = data.intro;
      document.getElementById("opis-galerii").innerHTML = data.opis;
    })
    .catch((error) => {
      document.getElementById("intro-galeria").innerHTML = "Nie udało się wczytać tekstu.";
    });
}