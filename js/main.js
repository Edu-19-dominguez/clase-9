class Celular {

    constructor(id, marca, modelo, precio, stock) {
        this.id = id;
        this.marca = marca;
        this.modelo = modelo;
        this.precio = precio;
        this.stock = stock;
    }
}

const celularesIniciales = [
    new Celular(1, "Samsung", "Galaxy S24", 1200000, 10),
    new Celular(2, "Apple", "Iphone 15", 1800000, 5),
    new Celular(3, "Motorola", "Edge 50", 900000, 8)
];

let celulares =
    JSON.parse(localStorage.getItem("celulares")) ??
    celularesIniciales;

const contenedor = document.getElementById("contenedorCelulares");
const btnAgregar = document.getElementById("btnAgregar");
const mensaje = document.getElementById("mensaje");

const inputMarca = document.getElementById("marca");
const inputModelo = document.getElementById("modelo");
const inputPrecio = document.getElementById("precio");
const inputStock = document.getElementById("stock");
const buscador = document.getElementById("buscador");

function guardarCelulares() {

    localStorage.setItem(
        "celulares",
        JSON.stringify(celulares)
    );
}

function cargarCelulares() {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve(celulares);

        }, 2000);

    });
}

async function iniciarAplicacion() {

    try {

        mensaje.textContent =
            "Cargando celulares...";

        const datos = await cargarCelulares();

        renderizarCelulares(datos);

    } catch (error) {

        mensaje.textContent =
            "Error al cargar los celulares.";

    } finally {

        setTimeout(() => {

            mensaje.textContent =
                "Promoción especial: 10% de descuento en Samsung.";

        }, 3000);

    }
}

function renderizarCelulares(lista) {

    contenedor.innerHTML = "";

    for (const celular of lista) {

        const {
            id,
            marca,
            modelo,
            precio,
            stock
        } = celular;

        contenedor.innerHTML += `
            <div class="tarjeta">

                <h3>${modelo}</h3>

                <p>Marca: ${marca}</p>
                <p>Precio: $${precio}</p>
                <p>Stock: ${stock}</p>

                <div class="botones">

                    <button onclick="venderCelular(${id})">
                        Vender
                    </button>

                    <button
                        class="btnEliminar"
                        onclick="eliminarCelular(${id})">
                        Eliminar
                    </button>

                </div>

            </div>
        `;
    }
}

function venderCelular(id) {

    const celular = celulares.find(
        celular => celular.id === id
    );

    if (celular.stock > 0) {

        celular.stock--;

        mensaje.textContent =
            celular.stock >= 0
                ? "Venta realizada. Stock actual: " + celular.stock
                : "No hay stock.";

    } else {

        mensaje.textContent =
            "No hay stock disponible para vender.";
    }

    guardarCelulares();

    renderizarCelulares(celulares);
}

function eliminarCelular(id) {

    celulares = celulares.filter(
        celular => celular.id !== id
    );

    guardarCelulares();

    renderizarCelulares(celulares);

    mensaje.textContent =
        "Celular eliminado correctamente.";
}

btnAgregar.addEventListener("click", () => {

    try {

        const marca = inputMarca.value;
        const modelo = inputModelo.value;
        const precio = Number(inputPrecio.value);
        const stock = Number(inputStock.value);

        if (
            marca === "" ||
            modelo === "" ||
            precio <= 0 ||
            stock <= 0
        ) {

            throw new Error(
                "Complete todos los campos correctamente."
            );
        }

        const nuevoCelular = new Celular(
            celulares.length + 1,
            marca,
            modelo,
            precio,
            stock
        );

        celulares.push(nuevoCelular);

        guardarCelulares();

        renderizarCelulares(celulares);

        mensaje.textContent =
            "Celular agregado correctamente.";

        inputMarca.value = "";
        inputModelo.value = "";
        inputPrecio.value = "";
        inputStock.value = "";

    } catch (error) {

        mensaje.textContent =
            error.message;

    } finally {

    }
});

buscador.addEventListener("keyup", () => {

    const texto = buscador.value.toLowerCase();

    const resultado = celulares.filter(
        celular =>
            celular.modelo.toLowerCase().includes(texto)
    );

    renderizarCelulares(resultado);
});

guardarCelulares();

iniciarAplicacion();