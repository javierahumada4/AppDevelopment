let slideIndex = 1;
const container = document.querySelector(".carousel-container");
const slide = document.querySelector(".carousel-slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");


let isPrevPressed = false;
let isNextPressed = false;
let timeOutTime = 1000;
let pressTimeout;

document.addEventListener("DOMContentLoaded", function () {
    const subastas = [
        { nombre: "Reloj Rolex", precio: "5000", imagen: "rolex.jpg", id: 1 },
        { nombre: "Pintura de Van Gogh", precio: "20000", imagen: "vangogh.jpg", id: 2 },
        { nombre: "Coche: Ford Clásico", precio: "15000", imagen: "ford.jpg", id: 3 }
    ];
    slide.innerHTML = "";

    subastas.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("carousel-item");
        div.id = item.id;

        div.innerHTML = `
            <div class="carousel-item mySlides" id=${item.id}>
                <a href="bid.html?id=${item.id}" class="resultado-item">
                    <div class="image-box">
                        <img src="../Images/${item.imagen}" alt="Imagen ${item.id}">
                    </div>
                </a>
                <div class="text-container">
                    <h3 class="item-name">${item.nombre}</h3>
                    <p class="item-time">Tiempo restante: 1 día</p>
                    <p class="item-price">${item.precio}</p>
                </div>
            </div>
        `;
        slide.appendChild(div);
    });

    prevBtn.addEventListener("mousedown", () => {
        if (!isPrevPressed) {
            isPrevPressed = true;
            plusSlides(-1);
            pressTimeout = setInterval(() => {
                plusSlides(-1);
            }, timeOutTime);
        }
        plusSlides(-1);
    });

    nextBtn.addEventListener("mousedown", () => {
        if (!isNextPressed) {
          isNextPressed = true;
          plusSlides(1);
          pressTimeout = setInterval(() => {
            plusSlides(1);
          }, timeOutTime);  
        }
    });

    window.addEventListener("mouseup", () => {
        clearInterval(pressTimeout);  // Detenemos el intervalo cuando se suelta el botón
        isPrevPressed = false;
        isNextPressed = false;
    });
    
    showSlides(slideIndex);
});

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    const slides = document.querySelectorAll(".mySlides");
    

    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}

    // Get the width of one slide
    const slideWidth = slides[0].offsetWidth;
    
    // Calculate the new scroll position based on slide index
    const offset = (slideIndex - 1) * slideWidth;

    container.scrollTo({
        left: offset,
        behavior: "smooth"
    });
}
