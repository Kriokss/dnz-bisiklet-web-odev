// Mobil menü aç/kapat
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");
menuBtn.addEventListener("click", function () {
  menu.classList.toggle("acik");
});

// Galeri: görsele tıklayınca büyüt
var lightbox = document.getElementById("lightbox");
if (lightbox) {
  var buyukResim = document.getElementById("lightbox-img");
  var linkler = document.querySelectorAll(".gal-link");
  for (var i = 0; i < linkler.length; i++) {
    linkler[i].addEventListener("click", function (e) {
      e.preventDefault();
      buyukResim.src = this.getAttribute("href");
      lightbox.classList.remove("gizli");
    });
  }
  lightbox.addEventListener("click", function () {
    lightbox.classList.add("gizli");
  });
}

// Form: geçmiş tarih kontrolü
var form = document.getElementById("randevu");
if (form) {
  var tarih = document.getElementById("tarih");
  var bugun = new Date().toISOString().split("T")[0];
  tarih.setAttribute("min", bugun);
  form.addEventListener("submit", function (e) {
    if (tarih.value < bugun) {
      e.preventDefault();
      alert("Lütfen bugünden sonraki bir tarih seçin.");
    }
  });
}
