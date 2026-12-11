document.addEventListener("DOMContentLoaded", function () {
  ladujPodstrona("podstrony/glowna.html");
});

function ladujPodstrona(strona) {
  const element = document.getElementById("content");
  fetch(strona)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Błąd sieci");
      }
      return response.text();
    })
    .then((data) => {
      element.innerHTML = data;
      piszData();
      piszCzas();
      current = 0;
      startFormularz();
      startPorady();
      startGaleria();
    })
    .catch((error) => {
      element.innerHTML = "<p>Błąd ładowania treści</p>";
    });
}
