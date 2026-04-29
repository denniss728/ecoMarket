import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './style.css'

import { productos } from './data/producto.js'
import { barraBusqueda, mostrarHero } from './components/catalogo.js'
import {mostrarCatalogo} from './components/catalogo.js'
import{configuracionPrincipalEventos, mostrarModalDetalles} from './components/catalogo.js'
import { mostrarFormularioContacto } from './components/catalogo.js'

function inicializarApp(){
  document.querySelector('#app').innerHTML = `
    ${ mostrarHero()}
    ${mostrarCatalogo()}
    ${mostrarModalDetalles()}
    ${mostrarFormularioContacto()}
  `;
  configuracionPrincipalEventos();
  
}

inicializarApp();


document.addEventListener('keyup', e => {
    // Verificamos que el usuario esté escribiendo en tu barra de búsqueda
    if (e.target.id === 'inputBusqueda') {
        const textoUser = e.target.value.toLowerCase();
        const listaProductos = document.querySelectorAll('#contenedor-productos > div');

        listaProductos.forEach(tarjeta => {
            // Obtenemos todo el texto de la tarjeta (nombre, descripción, etc.)
            const contenidoSaber = tarjeta.innerText.toLowerCase();
            
            // Si el texto coincide, mostramos la columna de Bootstrap; si no, la ocultamos
            if (contenidoSaber.includes(textoUser)) {
                tarjeta.style.display = ""; // Visible
            } else {
                tarjeta.style.display = "none"; // Oculto
            }
        });
    }
});
































