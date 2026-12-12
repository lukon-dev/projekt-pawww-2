$(".nav-link").on("click", function () {
  $(".nav-link").removeClass("active");
  $(this).addClass("active");
});
$("#logo").on("click", function () {
  $(".nav-link").removeClass("active");
  $(".nav-link").first().addClass("active");
});
$(document).on("click", "#intro .btn, #btnSprawdz", function () {
  $(".nav-link").removeClass("active");
  $('.nav-link[href="#przepisy"]').addClass("active");
});
