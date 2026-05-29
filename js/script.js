// Arreglo vacío
let listaDeCompras = [];

// Elementos HTML
const productoInput = document.getElementById("productoInput");

const agregarBtn = document.getElementById("agregarBtn");

const eliminarBtn = document.getElementById("eliminarBtn");

const listaProductos = document.getElementById("listaProductos");


// Función agregar producto
const agregarProducto = (producto) => {

  // Eliminar espacios
  producto = producto.trim();

  // Validar campo vacío
  if(producto === ""){
    alert("Ingresa un producto");
    return;
  }

  // Evitar duplicados
  if(listaDeCompras.includes(producto)){
    alert("El producto ya existe");
    return;
  }

  // Agregar producto
  listaDeCompras.push(producto);

  // Mostrar lista
  mostrarLista();
};


// Función eliminar producto
const eliminarProducto = (producto) => {

  // Filtrar productos
  listaDeCompras = listaDeCompras.filter(
    item => item !== producto
  );

  // Mostrar lista
  mostrarLista();
};


// Función mostrar lista
const mostrarLista = () => {

  // Limpiar HTML
  listaProductos.innerHTML = "";

  // Recorrer arreglo
  listaDeCompras.forEach(producto => {

    // Crear elemento li
    const li = document.createElement("li");

    // Agregar texto
    li.textContent = producto;

    // Agregar al ul
    listaProductos.appendChild(li);

  });

};


// Evento agregar
agregarBtn.addEventListener("click", () => {

  agregarProducto(productoInput.value);

  // Limpiar input
  productoInput.value = "";

});


// Evento eliminar
eliminarBtn.addEventListener("click", () => {

  eliminarProducto(productoInput.value);

  // Limpiar input
  productoInput.value = "";

});