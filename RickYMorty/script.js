const boton = document.querySelector("#btnPersonaje");
const contenedor = document.querySelector("#personaje");

const URL = "https://rickandmortyapi.com/api/character/";

function mostrarDatos(nombre, imagen, estado) {

  contenedor.innerHTML = `
    <h2> Nombre: ${nombre}</h2>
    <img src="${imagen}" alt="${nombre}">
    <p>Estado: ${estado}</p>
  `;
}

async function fetchPosts() {

  try {

    const idAleatorio = Math.floor(Math.random() * 826) + 1;
    const response = await fetch(`${URL}${idAleatorio}`);
    const dato = await response.json();
    mostrarDatos(dato.name, dato.image, dato.status);
  } catch (error) {

    console.log(error);
  }

}

boton.addEventListener("click", fetchPosts);