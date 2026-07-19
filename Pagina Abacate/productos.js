const productos = [

    {
        id: 1,
        nombre: "Conjunto Uva",
        categoria: "Conjuntos",
        precio: "$49.900",
        imagen: "3piezastodo.jpeg",
        descripcion: "conjunto de 3 piezas color Violeta Talle 0-3M"
    },

    {
        id: 2,
        nombre: "Vestido Flor",
        categoria: "Vestidos",
        precio: "$45.000",
        imagen: "vestidodelant.jpeg",
        descripcion: "Vestido color Amarillo patito Talle 0-3M"
    },

    {
        id: 3,
        nombre: "Jardinero Elefante",
        categoria: "Jardineros",
        precio: "$35.000",
        imagen: "jardinerodelante.jpeg",
        descripcion: "Jardinero color Tostado Talle 0-3M"
    },


];

const contenedor = document.querySelector(".product-grid");

function mostrarProductos() {

    contenedor.innerHTML = "";

    productos.forEach(producto => {

        contenedor.innerHTML += `

            <article class="card">

                <img src="${producto.imagen}" alt="${producto.nombre}">

                <div class="card-body">

                    <span class="categoria">${producto.categoria}</span>

                    <h3>${producto.nombre}</h3>

                    <p>${producto.descripcion}</p>

                    <div class="precio">${producto.precio}</div>

                    <a
                        href="https://wa.me/5492284399666?text=Hola,%20quiero%20consultar%20por%20${encodeURIComponent(producto.nombre)}"
                        class="btn-primary"
                        target="_blank">

                        Consultar

                    </a>

                </div>

            </article>

        `;

    });

}

mostrarProductos();