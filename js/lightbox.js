const imagenes = document.querySelectorAll('.img-galeria');
const imagenesLight = document.querySelector('.agregar-imagen');
const contenedorLight = document.querySelector('.imagen-light');
const closeLight = document.querySelector('.close');
const burguer1 = document.querySelector('.burguer');

imagenes.forEach(imagen =>{
    imagen.addEventListener('click', () =>{
        aparecerImagen(imagen.getAttribute('src'));
    });
});

contenedorLight.addEventListener('click', (e) =>{
    if(e.target !== imagenesLight && e.target !== closeLight){
        ocultarImagen();
    }
});

closeLight.addEventListener('click', () =>{
    ocultarImagen();
});

const aparecerImagen = (imagen) =>{
    imagenesLight.src = imagen;
    contenedorLight.classList.add('show');
    imagenesLight.classList.add('showImage');
    burguer1.style.opacity = '0';
}

const ocultarImagen = () =>{
    contenedorLight.classList.remove('show');
    imagenesLight.classList.remove('showImage');
    burguer1.style.opacity = '1';
}