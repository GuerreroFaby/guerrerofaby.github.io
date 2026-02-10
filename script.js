const slides = [
    {
        titulo: "Ciclo Completo",
        texto: "Después de tanto esfuerzo, por fin llegó el día. Celebra conmigo el cierre de una etapa y el emocionante inicio de la siguiente.",
        img: "https://i.pinimg.com/originals/3d/50/56/3d5056c73dcf14c1e5dc20aabffb98ce.gif"
    },
    {
        titulo: "Gracias por acompañarme en esta bonita etapa",
        texto: "Crecimos juntos en el colegio y ahora nos toca disfrutar juntos de la libertad. ¡Salinas nos espera!",
        img: "https://i.pinimg.com/originals/40/bc/64/40bc64d98b0dc5757b82197eae0cdf59.gif"
    },
    {
        titulo: "El Inicio de Todo",
        texto: "Se termina el colegio y empiezan los mejores años de nuestras vidas. No hay mejor regalo para mis 18 que celebrar este gran logro con los amigos que hicieron este camino inolvidable.",
        img: "https://i.pinimg.com/736x/7f/2c/bd/7f2cbd8a8864103117d5af959a659e55.jpg"
    }
];

let currentIndex = 0;


const h2 = document.querySelector(".text-content h2");
const p = document.querySelector(".text-content p");
const img = document.querySelector(".carousel-img");
const indicators = document.querySelectorAll(".indicator");
const btnLeft = document.querySelector(".left");
const btnRight = document.querySelector(".right");
const modal = document.getElementById("modalSalinas");
const closeModal = document.querySelector(".close-modal");


function updateCarousel(index) {
    if (!img || !h2 || !p) return; 
    
    h2.textContent = slides[index].titulo;
    p.textContent = slides[index].texto;
    img.src = slides[index].img;

  
    img.style.width = "400px"; 
    img.style.height = "200px";
    img.style.objectFit = "cover";
    img.style.borderRadius = "15px";

    indicators.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}


if(btnRight) {
    btnRight.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel(currentIndex);
    });
}

if(btnLeft) {
    btnLeft.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel(currentIndex);
    });
}

indicators.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        currentIndex = i;
        updateCarousel(currentIndex);
    });
});


setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel(currentIndex);
}, 6000);


function openDetails() {
    if(modal) modal.style.display = "block";
}

if(closeModal) {
    closeModal.onclick = function() {
        modal.style.display = "none";
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
    // Nueva lógica para cerrar los otros modales si haces clic fuera
    if (event.target.classList.contains('modal-overlay')) {
        event.target.style.display = "none";
    }
}


function confirmarAsistencia() {
    const familia = prompt("Escribe tu nombre o el de tu familia:");
    
    if (familia != null && familia.trim() !== "") {
        const numero = "593985378240";
        
        const textoBase = `Buenas! nosotros, ${familia} SI/NO iremos, gracias/lo siento`;
        
        const mensaje = encodeURIComponent(textoBase);
        // Link corregido para que funcione
        const url = "https://wa.me/" + numero + "?text=" + mensaje;
        
        window.open(url, '_blank');
    }
}


updateCarousel(currentIndex);



function openSpecificModal(modalId) {
    const targetModal = document.getElementById(modalId);
    if(targetModal) targetModal.style.display = "block";
}

function closeSpecificModal(modalId) {
    const targetModal = document.getElementById(modalId);
    if(targetModal) targetModal.style.display = "none";
}
