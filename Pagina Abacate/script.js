/*=====================================
  ABACATE BEBÉ
  script.js
======================================*/

/*=========================
  HEADER AL HACER SCROLL
=========================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});


/*=========================
  ANIMACIÓN DE APARICIÓN
=========================*/

const elementos = document.querySelectorAll(
    ".about, .products, .benefits, .gallery, .contact, .card, .benefit"
);

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

elementos.forEach(el=>observer.observe(el));


/*=========================
  BOTÓN VOLVER ARRIBA
=========================*/

const btnTop = document.createElement("button");

btnTop.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';

btnTop.className = "backTop";

document.body.appendChild(btnTop);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        btnTop.classList.add("visible");

    }else{

        btnTop.classList.remove("visible");

    }

});

btnTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*=========================
  AÑO AUTOMÁTICO FOOTER
=========================*/

const year = new Date().getFullYear();

const small = document.querySelector("footer small");

if(small){

    small.innerHTML = `© ${year} Abacate Bebé · Todos los derechos reservados.`;

}

/*=========================
    MENÚ HAMBURGUESA
=========================*/

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

    });

}