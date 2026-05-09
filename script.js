

const menuToggle =
document.getElementById("menu-toggle");

const menu =
document.getElementById("menu");

menuToggle.addEventListener("click", () => {

  menu.classList.toggle("active");

});



const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop =
    section.offsetTop - 150;

    const sectionHeight =
    section.offsetHeight;

    if(

      pageYOffset >= sectionTop &&
      pageYOffset < sectionTop + sectionHeight

    ){

      current =
      section.getAttribute("id");

    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if(

      link.getAttribute("href") ===
      "#" + current

    ){

      link.classList.add("active");

    }

  });

});



navLinks.forEach(link => {

  link.addEventListener("click", () => {

    menu.classList.remove("active");

  });

});



const banners = [

  "banner1.jpg",
  "banner2.jpg",
  "banner3.jpg"

];

let currentBanner = 0;

setInterval(() => {

  currentBanner++;

  if(currentBanner >= banners.length){

    currentBanner = 0;

  }

  document.getElementById("banner").src =
  banners[currentBanner];

}, 5000);



function beli(mobil){

  let nomor =
  "62895327715278";

  let pesan =
  "Halo Astrido Toyota, saya tertarik dengan mobil " +
  mobil;

  window.open(

    "https://wa.me/" +
    nomor +
    "?text=" +
    encodeURIComponent(pesan),

    "_blank"

  );

}

// =====================================
// BACK TO TOP
// =====================================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    topBtn.style.display = "flex";

  }else{

    topBtn.style.display = "none";

  }

});

// klik tombol top

topBtn.addEventListener("click", () => {

  window.scrollTo({

    top:0,
    behavior:"smooth"

  });

});

// =====================================
// FADE ANIMATION
// =====================================

const fades =
document.querySelectorAll(".fade");

function fadeAnimation(){

  fades.forEach(item => {

    const top =
    item.getBoundingClientRect().top;

    if(top < window.innerHeight - 80){

      item.classList.add("show");

    }

  });

}

window.addEventListener("scroll", fadeAnimation);

fadeAnimation();

// =====================================
// FORM KOMENTAR
// =====================================

const komentarForm =
document.querySelector(".komentar-form");

if(komentarForm){

  komentarForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
      "Komentar berhasil dikirim 😊"
    );

    komentarForm.reset();

  });

}