document.addEventListener("DOMContentLoaded", function () {
    // Base de datos ficticia
    const subastas = [
        { nombre: "Reloj Rolex", precio: "5000", imagen: "rolex.jpg", enlace: "bid.html?id=1" },
        { nombre: "Pintura de Van Gogh", precio: "20000", imagen: "vangogh.jpg", enlace: "bid.html?id=2" },
        { nombre: "Coche: Ford Clásico", precio: "15000", imagen: "ford.jpg", enlace: "bid.html?id=3" }
    ];

    // Cuando pulsamos el botón de buscar nos redirige a la página de search con el query de la búsqueda
    window.redirigirBusqueda = function () {
        const query = document.getElementById("search").value;
        const url = `search.html?query=${encodeURIComponent(query)}`;
        window.location.href = url;
    };

    window.buscar = function () {
        // Obtiene la query de la URL de la página
        const params = new URLSearchParams(window.location.search);
        const query = params.get("query")
        
        // Obtiene los resultados que coinciden con la query (en este caso la contienen)
        const resultados = subastas.filter(item => item.nombre.toLowerCase().includes(query.toLowerCase()));

        // Actualiza el título y muestra los resultados de búsqueda
        actualizarTitulo(query);
        mostrarResultados(resultados);
    };

    // Llamamos automáticamente a la función buscar cuando carga la página
    if (window.location.pathname.includes("search.html")) {
        window.buscar();
    }

    // Actualiza el título para que muestre la búsqueda realizada
    function actualizarTitulo(query) {
        const titulo = document.querySelector(".title h1");
        titulo.textContent = `Resultados de búsqueda para: ${query}`;
    }

    // Mostramos los resultados de búsqueda
    function mostrarResultados(resultados) {
        const contenedor = document.getElementById("results");
        contenedor.innerHTML = "";

        if (resultados.length === 0) {
            contenedor.innerHTML = "<p>No se encontraron resultados.</p>";
            return;
        }

        resultados.forEach(item => {
            const div = document.createElement("div");
            div.classList.add("item");
            div.innerHTML = `
                <a href="${item.enlace}" class="resultado-item">
                <img src="../Images/${item.imagen}" alt="${item.nombre}">
                </a>
                <div class="text">
                    <h3>${item.nombre}</h3>
                    <p>Precio: ${item.precio} EUR</p>
                </div>
            `;
            contenedor.appendChild(div);
        });
    }  
});