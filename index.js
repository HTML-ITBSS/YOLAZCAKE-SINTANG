function toggleDark(){

  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    localStorage.setItem("theme","dark");
  }else{
    localStorage.setItem("theme","light");
  }

}

function toggleMenu(){
  const dropdown = document.getElementById("dropdown");
  const burger = document.getElementById("hamburger");

  dropdown.classList.toggle("show");
  burger.classList.toggle("active");

  burger.innerHTML = burger.classList.contains("active") ? "✖" : "☰";
}

window.addEventListener("load", ()=>{

  const savedTheme = localStorage.getItem("theme");

  if(savedTheme === "dark"){
    document.body.classList.add("dark");
  }

});

document.querySelectorAll(".dropdown p").forEach(item => {

  item.addEventListener("click", () => {

    const dropdown = document.getElementById("dropdown");
    const burger = document.getElementById("hamburger");

    dropdown.classList.remove("show");
    burger.classList.remove("active");

    burger.innerHTML = "☰";

  });

});

const els = document.querySelectorAll('.fade');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.15 });

els.forEach(el => observer.observe(el));

document.getElementById("waForm").addEventListener("submit", function(e){
  e.preventDefault();

  var nama = document.getElementById("wa_nama").value;
  var nomor = document.getElementById("wa_nomor").value;
  var pesan = document.getElementById("wa_pesan").value;

  var nomorTujuan = "6281578157888";

  var text = `Halo YOLAZCAKE Sintang 👋

Nama: ${nama}
No WA: ${nomor}

Pesan:
${pesan}`;

  var url = "https://api.whatsapp.com/send?phone=" 
            + nomorTujuan 
            + "&text=" 
            + encodeURIComponent(text);

  window.location.href = url;
});
