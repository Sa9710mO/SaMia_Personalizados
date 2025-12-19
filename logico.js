// logica.js - El cerebro del carrito

// 1. Cuando la página carga, actualizamos el numerito del carrito
document.addEventListener('DOMContentLoaded', () => {
    actualizarContador();
    if (window.location.pathname.includes('carrito.html')) {
        mostrarProductosEnCarrito();
    }
});

// 2. Función para agregar productos (se usa en el botón)
function agregarAlCarrito(nombre, precio) {
    // Obtenemos el carrito actual o creamos uno vacío
    let carrito = JSON.parse(localStorage.getItem('miCarrito')) || [];
    
    // Agregamos el nuevo producto
    carrito.push({ nombre: nombre, precio: precio });
    
    // Guardamos en la memoria del navegador
    localStorage.setItem('miCarrito', JSON.stringify(carrito));
    
    // Actualizamos el numero y avisamos
    actualizarContador();
    alert("¡Producto agregado al carrito!");
}

// 3. Función para actualizar el numerito del menú
function actualizarContador() {
    let carrito = JSON.parse(localStorage.getItem('miCarrito')) || [];
    const contador = document.getElementById('contador-carrito');
    if (contador) {
        contador.innerText = carrito.length;
    }
}

// 4. Función para mostrar la lista en la página carrito.html
function mostrarProductosEnCarrito() {
    let carrito = JSON.parse(localStorage.getItem('miCarrito')) || [];
    const lista = document.getElementById('lista-carrito');
    const totalElemento = document.getElementById('total-carrito');
    
    if (lista) {
        lista.innerHTML = ''; // Limpiar lista
        let total = 0;

        carrito.forEach((producto, index) => {
            let fila = document.createElement('div');
            fila.style.borderBottom = "1px solid #ddd";
            fila.style.padding = "10px";
            fila.style.display = "flex";
            fila.style.justifyContent = "space-between";
            
            fila.innerHTML = `
                <span>${producto.nombre}</span>
                <span>$${producto.precio}</span>
                <button onclick="eliminarDelCarrito(${index})" style="background:red; color:white; border:none; cursor:pointer;">X</button>
            `;
            lista.appendChild(fila);
            total += parseFloat(producto.precio);
        });

        totalElemento.innerText = "$" + total;
    }
}

// 5. Función para borrar un producto
function eliminarDelCarrito(index) {
    let carrito = JSON.parse(localStorage.getItem('miCarrito')) || [];
    carrito.splice(index, 1); // Quitar elemento
    localStorage.setItem('miCarrito', JSON.stringify(carrito));
    mostrarProductosEnCarrito();
    actualizarContador();
}