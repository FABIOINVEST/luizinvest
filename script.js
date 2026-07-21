// ===============================
// INICIALIZAR QUANDO DOM ESTÁ PRONTO
// ===============================

// Variáveis globais
let lightbox, lightboxImg, imagensAtuais = [], indiceAtual = 0;

// Funções globais do carrossel
function moverCarrossel(botao, direcao){

    const carrossel = botao.closest(".carrossel");

    const imagens = carrossel.querySelectorAll(".carrossel-imgs img");

    let indice = parseInt(carrossel.dataset.indice);

    imagens[indice].classList.remove("ativa");

    indice += direcao;

    if(indice < 0){

        indice = imagens.length - 1;

    }

    if(indice >= imagens.length){

        indice = 0;

    }

    imagens[indice].classList.add("ativa");

    carrossel.dataset.indice = indice;

}

// Funções globais do lightbox
function abrirLightbox(img){

    const carrossel = img.closest(".carrossel");

    imagensAtuais = [...carrossel.querySelectorAll("img")];

    indiceAtual = imagensAtuais.indexOf(img);

    lightboxImg.src = img.src;

    lightbox.classList.add("aberto");

}

function fecharLightbox(){

    lightbox.classList.remove("aberto");

}

function moverLightbox(direcao){

    indiceAtual += direcao;

    if(indiceAtual < 0){

        indiceAtual = imagensAtuais.length - 1;

    }

    if(indiceAtual >= imagensAtuais.length){

        indiceAtual = 0;

    }

    lightboxImg.src = imagensAtuais[indiceAtual].src;

}

// Inicialização quando DOM está pronto
document.addEventListener("DOMContentLoaded", () => {

// ===============================
// HEADER AO ROLAR
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(17,17,17,.98)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.2)";

    } else {

        header.style.background = "rgba(17,17,17,.95)";
        header.style.boxShadow = "none";

    }

});

// ===============================
// INICIALIZAR CARROSSEL
// ===============================

document.querySelectorAll(".carrossel").forEach(carrossel => {

    const imagens = carrossel.querySelectorAll(".carrossel-imgs img");

    let indice = 0;

    imagens.forEach((img, i) => {

        img.classList.toggle("ativa", i === 0);

    });

    carrossel.dataset.indice = indice;

});

// ===============================
// INICIALIZAR LIGHTBOX
// ===============================

lightbox = document.getElementById("lightbox");

lightboxImg = document.getElementById("lightbox-img");

// ===============================
// LISTENER DE TECLADO PARA LIGHTBOX
// ===============================

document.addEventListener("keydown",(e)=>{

    if(!lightbox.classList.contains("aberto")) return;

    if(e.key==="Escape"){

        fecharLightbox();

    }

    if(e.key==="ArrowRight"){

        moverLightbox(1);

    }

    if(e.key==="ArrowLeft"){

        moverLightbox(-1);

    }

});

// ===============================
// ANIMAÇÃO AO APARECER
// ===============================

const elementos = document.querySelectorAll(

".card,.empreendimento,.titulo,.hero .texto,.hero img"

);

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{threshold:.15});

elementos.forEach(el=>{

    el.style.opacity="0";

    el.style.transform="translateY(40px)";

    el.style.transition=".8s";

    observer.observe(el);

});

// ===============================
// ROLAGEM SUAVE DOS LINKS
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",function(e){

        const destino = document.querySelector(this.getAttribute("href"));

        if(!destino) return;

        e.preventDefault();

        destino.scrollIntoView({

            behavior:"smooth"

        });

    });

});

}); // FIM DO DOMContentLoaded