$(document).ready(function () {
  $(document).on(
    {
      mouseenter: function () {
        $(this).css("cursor", "zoom-in").animate({ fontSize: "1.2em" }, 400);
      },
      mouseleave: function () {
        $(this).animate({ fontSize: "1em" }, 400);
      },
    },
    "#o-kuchni p",
  );
});