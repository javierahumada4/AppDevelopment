document.addEventListener("DOMContentLoaded", function() {

    // Base de datos ficticia
    const subastas = [
        { nombre: "Reloj Rolex", precio: "5000", imagen: "rolex.jpg", id: 1 },
        { nombre: "Pintura de Van Gogh", precio: "20000", imagen: "vangogh.jpg", id: 2 },
        { nombre: "Coche: Ford Clásico", precio: "15000", imagen: "ford.jpg", id: 3 }
    ];
    
    // Obtener el ID de la subasta desde la URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    // Buscar la subasta correspondiente
    const subasta = subastas.find(item => item.id == id);

    if (subasta) {
        // Mostrar los detalles de la subasta
        document.getElementById("auction-name").textContent = subasta.nombre;
        document.getElementById("current-price").textContent = subasta.precio;
        document.getElementById("auction-image").src = `../Images/${subasta.imagen}`;
    } else {
        alert("Subasta no encontrada.");
    }

});