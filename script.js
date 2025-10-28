// Información de los productos Gucci
const productos = [
    {
        nombre: 'Gucci Rouge à Lèvres Satin',
        descripcion: 'Labial con acabado satinado y fragancia floral. Elegancia y color intenso.',
        precio: 45.00,
        imagen: 'labial.webp'
    },
    {
        nombre: 'Gucci Sérum de Teint',
        descripcion: 'Base líquida ligera que deja la piel radiante y uniforme.',
        precio: 68.00,
        imagen: 'base.webp'
    },
    {
        nombre: 'Gucci Éclat Soleil Bronzer',
        descripcion: 'Polvo bronceador sedoso con aroma floral, ideal para un look natural.',
        precio: 62.00,
        imagen: 'bronceador.webp'
    },
    {
        nombre: 'Gucci Beauté Des Yeux Palette',
        descripcion: 'Paleta de sombras con tonos cálidos y acabados brillantes de alta duración.',
        precio: 160.00,
        imagen: 'paleta.webp'
    }
];

// Seleccionamos el contenedor principal
const catalogo = document.getElementById('catalogo');

// Función para crear cada tarjeta
function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    // Se agregan los elementos a la tarjeta
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

// Función que renderiza todo el catálogo
function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

// Se llama a la función al cargar la página
window.onload = renderizarCatalogo;
