$(document).ready(function () {
  $("#o-kuchni p")
    .css("cursor", "zoom-in")
    .hover(
      function () {
        $(this).animate({ fontSize: "1.2em" }, 400);
      },
      function () {
        $(this).animate({ fontSize: "1em" }, 400);
      },
    );
});
