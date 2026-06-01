const contenedor = document.querySelector("#usuario");

const URL = "https://jsonplaceholder.typicode.com/users/1";

function mostrarDatos(nombre, email, telefono) {

  contenedor.innerHTML = `
    <h2>${nombre}</h2>
    <p>Email: ${email}</p>
    <p>Teléfono: ${telefono}</p>
  `;
}

async function fetchPosts() {

  try {
    const response = await fetch(URL);
    const dato = await response.json();
    mostrarDatos(dato.name, dato.email, dato.phone);
  } catch (error) {
    console.log(error);
  }

}

fetchPosts();