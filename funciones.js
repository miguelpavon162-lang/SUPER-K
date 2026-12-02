// Productos disponibles en la tienda

let productos = [
    {nombre: "Leche", precio: 28, cantidad: 20, imagen: "🥛"},
    {nombre: "Huevo", precio: 48, cantidad: 15, imagen: "🥚"},
    {nombre: "Arroz", precio: 32, cantidad: 25, imagen: "🍚"},
    {nombre: "Pan", precio: 45, cantidad: 18, imagen: "🍞"},
    {nombre: "Refresco", precio: 20, cantidad: 30, imagen: "🥤"},
    {nombre: "Aceite", precio: 42, cantidad: 12, imagen: "🫗"}
];

let carrito = [];
let total = 0;
let ventaTotal = 0;

// Mostrar los productos de la tienda

function mostrarProductos() {

    let catalogo = document.getElementById("catalogo");
    let busqueda = document.getElementById("buscar").value;

    catalogo.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {

        let p = productos[i];

        if (p.nombre.toLowerCase().includes(busqueda.toLowerCase())) {

            catalogo.innerHTML += `
                <div class="producto">
                    <div class="imagen">${p.imagen}</div>
                    <h3>${p.nombre}</h3>
                    <p class="precio">$${p.precio.toFixed(2)}</p>
                    <p>Disponibles: ${p.cantidad}</p>
                    <button onclick="agregarCarrito(${i})">
                        Agregar
                    </button>
                </div>
            `;
        }
    }
}

// Agregar un producto al carrito

function agregarCarrito(i) {

    let cantidad = 0;

    for (let j = 0; j < carrito.length; j++) {
        if (carrito[j] === i) {
            cantidad++;
        }
    }

    if (cantidad >= productos[i].cantidad) {
        alert("No hay suficientes productos");
        return;
    }

    carrito.push(i);

    mostrarCarrito();
}

// Mostrar el carrito y calcular el total

function mostrarCarrito() {

    let lista = document.getElementById("carrito");

    lista.innerHTML = "";
    total = 0;

    for (let i = 0; i < carrito.length; i++) {

        let p = productos[carrito[i]];

        total = total + p.precio;

        lista.innerHTML += `
            <li>
                ${p.nombre} - $${p.precio.toFixed(2)}
                <button onclick="eliminarProducto(${i})">
                    Quitar
                </button>
            </li>
        `;
    }

    document.getElementById("total").textContent =
        total.toFixed(2);

    calcularCambio();
}

// Quitar un producto del carrito

function eliminarProducto(i) {

    carrito.splice(i, 1);

    mostrarCarrito();
}

// Calcular el cambio del cliente

function calcularCambio() {

    let pago = document.getElementById("pago").value;
    let efectivo = Number(document.getElementById("efectivo").value);
    let cambio = efectivo - total;

    if (pago === "transferencia") {

        document.getElementById("cambio").textContent =
            "Transferencia pendiente de verificar";

    } else if (cambio >= 0) {

        document.getElementById("cambio").textContent =
            "Cambio: $" + cambio.toFixed(2);

    } else {

        document.getElementById("cambio").textContent =
            "Faltan: $" + Math.abs(cambio).toFixed(2);
    }
}

// Registrar un pedido

function registrarVenta() {

    let cliente = document.getElementById("cliente").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let direccion = document.getElementById("direccion").value.trim();
    let entrega = document.getElementById("entrega").value;
    let pago = document.getElementById("pago").value;

    let efectivo = Number(
        document.getElementById("efectivo").value
    );

    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    if (cliente === "") {
        alert("Escribe el nombre del cliente");
        return;
    }

    if (entrega === "domicilio" &&
        (direccion === "" || telefono === "")) {

        alert("Escribe la dirección y el teléfono");
        return;
    }

    if (pago === "efectivo" && efectivo < total) {
        alert("El efectivo es insuficiente");
        return;
    }

    // Descontar los productos del inventario

    for (let i = 0; i < carrito.length; i++) {
        productos[carrito[i]].cantidad--;
    }

    let estadoPago;

    if (pago === "transferencia") {

        estadoPago = "Transferencia por verificar";

    } else if (entrega === "domicilio") {

        estadoPago = "Efectivo contra entrega";

    } else {

        estadoPago = "Pagado";
        ventaTotal = ventaTotal + total;
    }

    // Agregar el pedido al historial

    let registro = document.createElement("li");

    registro.textContent =
        cliente + " - $" + total.toFixed(2) +
        " - " + entrega + " - " + estadoPago;

    if (entrega === "domicilio") {
        registro.textContent +=
            " - " + direccion + " - Tel: " + telefono;
    }

    if (estadoPago !== "Pagado") {

        let importe = total;
        let boton = document.createElement("button");

        boton.textContent = "Confirmar pago";

        boton.onclick = function () {

            ventaTotal = ventaTotal + importe;

            document.getElementById("ventaTotal").textContent =
                ventaTotal.toFixed(2);

            boton.disabled = true;
            boton.textContent = "Pagado";
        };

        registro.appendChild(boton);
    }

    document.getElementById("ventas").appendChild(registro);

    document.getElementById("ventaTotal").textContent =
        ventaTotal.toFixed(2);

    document.getElementById("mensaje").textContent =
        "Pedido registrado correctamente";

    carrito = [];

    mostrarCarrito();
    mostrarProductos();
    mostrarInventario();
}

// Mostrar las existencias de cada producto

function mostrarInventario() {

    let tabla = document.getElementById("tablaInventario");

    tabla.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {

        let p = productos[i];

        let fila = tabla.insertRow();

        fila.insertCell().textContent = p.nombre;
        fila.insertCell().textContent = "$" + p.precio.toFixed(2);
        fila.insertCell().textContent = p.cantidad;
    }
}

// Registrar nuevos productos

function agregarProducto() {

    let nombre = document.getElementById("nombreNuevo").value.trim();
    let precio = Number(document.getElementById("precioNuevo").value);
    let cantidad = Number(document.getElementById("cantidadNueva").value);

    if (nombre === "" || precio <= 0 ||
        cantidad <= 0 || !Number.isInteger(cantidad)) {

        alert("Revisa los datos del producto");
        return;
    }

    productos.push({
        nombre: nombre.replace(/[<>&"']/g, ""),
        precio: precio,
        cantidad: cantidad,
        imagen: "📦"
    });

    mostrarProductos();
    mostrarInventario();

    alert("Producto agregado correctamente");

    document.getElementById("nombreNuevo").value = "";
    document.getElementById("precioNuevo").value = "";
    document.getElementById("cantidadNueva").value = "";
}

// Mostrar la información al abrir la página

mostrarProductos();
mostrarInventario();
