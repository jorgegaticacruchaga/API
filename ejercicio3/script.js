function mostrarPerro(imagenUrl) {
    const contenedorPosts = document.querySelector('#contenedor');
    
    contenedorPosts.innerHTML = ''; 

    const imgPerro = document.createElement('img');
    imgPerro.src = imagenUrl;
    imgPerro.alt = "Perro aleatorio";
    imgPerro.style.maxWidth = '300px'; 
    imgPerro.style.borderRadius = '8px'; 

    contenedorPosts.appendChild(imgPerro);
}

async function fetchPerro() {
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        
        if (!response.ok) {
            throw new Error('Error al conectar con la API de perritos');
        }

        const datos = await response.json();
        
        mostrarPerro(datos.message);

    } catch (error) {
        console.error('Hubo un error:', error);
        
        const contenedorPosts = document.querySelector('#contenedor');
        contenedorPosts.textContent = 'No se pudo cargar la imagen del perrito. Intenta de nuevo.';
    }   
}

document.querySelector('#btnFrase').addEventListener('click', fetchPerro);