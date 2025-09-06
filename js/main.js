const productos = [
  { id: 1, nombre: "Remera Umbra", precio: 10000 },
  { id: 2, nombre: "Buzo Umbra", precio: 30000 },
  { id: 3, nombre: "Taza Umbra", precio: 2500 },
  { id: 4, nombre: "Llavero Umbra", precio: 1500 }
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const seccionCarrito = document.getElementById("seccion-carrito");
const botonCarrito = document.getElementById("btn-carrito");
const botonVaciar = document.getElementById("btn-vaciar");
const botonComprar = document.getElementById("btn-comprar");
const mensajeCompra = document.getElementById("msg-compra");

function mostrarCarrito() {
  contenedorCarrito.innerHTML = "";
  carrito.forEach(producto => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = `${producto.nombre} x${producto.cantidad} - $${producto.precio * producto.cantidad}`;
    contenedorCarrito.appendChild(div);
  });
  const total = carrito.reduce((acum, producto) => acum + producto.precio * producto.cantidad, 0);
  totalCarrito.textContent = total;
  contadorCarrito.textContent = carrito.reduce((acum, producto) => acum + producto.cantidad, 0);
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  if (producto) {
    const productoExistente = carrito.find(p => p.id === id);
    if (productoExistente) {
      productoExistente.cantidad += 1;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }
    mostrarCarrito();
  }
}

function vaciarCarrito() {
  carrito = [];
  mostrarCarrito();
}

function comprar() {
  if (carrito.length === 0) {
    mensajeCompra.textContent = "Tu carrito está vacío 😅";
    return;
  }
  carrito = [];
  mostrarCarrito();
  mensajeCompra.textContent = "¡Compra realizada con éxito! 🎉";
  setTimeout(() => mensajeCompra.textContent = "", 3000);
}

document.querySelectorAll(".btn-principal").forEach(boton => {
  boton.addEventListener("click", () => {
    const id = parseInt(boton.getAttribute("data-id"));
    agregarAlCarrito(id);
  });
});

botonCarrito.addEventListener("click", () => {
  seccionCarrito.hidden = !seccionCarrito.hidden;
});

botonVaciar.addEventListener("click", vaciarCarrito);

botonComprar.addEventListener("click", comprar);

mostrarCarrito();
