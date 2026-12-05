// js/tandai-modern.js — pengayaan: padanan DOM modern untuk handler #btn-klasik
// Versi jQuery (js/jquery-legacy.js):
//   $(".legacy").addClass("border-primary").toggleClass("shadow");
document.querySelector("#btn-modern").addEventListener("click", () => {
  document.querySelectorAll(".legacy").forEach((kartu) => {
    kartu.classList.add("border-primary");
    kartu.classList.toggle("shadow");
  });
});
