import * as bootstrap from 'bootstrap';
import { productos } from '../data/producto.js'

export function mostrarHero() {
    return `
    <section class="bg-white bg-gradient text-primary py-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <h1 class="display-4 fw-bold mb-3">
              <iconify-icon icon="mdi:carrot" "mdi:fruit-pear" class="me-2"></iconify-icon>
              Frutas, verduras y legumbres de buena calidad.
              <iconify-icon icon="mdi:fruit-pear" class="me-2"></iconify-icon>
            </h1>
            <p class="lead mb-4">Aquí encontrarás los mejores productos muy frescos y de muy buena calidad garantizada.
            YUNIOR DENNIS</p>
            <a href="#catalogo" class="btn btn-light btn-lg">
              <iconify-icon icon="mdi:shopping" class="me-2"></iconify-icon> Ver catálogo de productos
            </a>
          </div>
          <div class="col-lg-6 text-center">
            <img src="https://www.shutterstock.com/image-photo/different-fresh-raw-vegetables-wicker-600nw-2706726205.jpg"      
                 class="img-fluid rounded-3 shadow" 
                 style="max-height: 430px; object-fit: cover;">
          </div>
        </div>
      </div>
    </section>`;
}
export const barraBusqueda = `
<div class="container my-4">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="p-3 bg-white shadow-sm rounded-4 border">
                <div class="input-group">
                    <span class="input-group-text bg-transparent border-0">
                        <iconify-icon icon="mdi:magnify" class="text-primary fs-4"></iconify-icon>
                    </span>
                    <input type="text" 
                           id="inputBusqueda" 
                           class="form-control border-0 fs-5" 
                           placeholder="¿Qué producto buscas hoy?">
                </div>
            </div>
        </div>
    </div>
</div>
`;
export function mostrarCatalogo() {
    return `
    
    ${barraBusqueda} 
    <section id="catalogo" class="py-2">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold titulo-impacto">Nuestro Catálogo</h2>
        </div>
        
        <div class="row g-4" id="contenedor-productos">
          ${productos.map(producto => mostrarCardProducto(producto)).join('')}
        </div>
      </div>
    </section>`;

}
function mostrarCardProducto(producto) {
    return  `
    <div class="col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm border-0">
        <img src="${producto.imagen}" class="card-img-top" style="height: 200px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title fw-bold">${producto.nombre}</h5>
          <p class="card-text text-muted small flex-grow-1">${producto.descripcion.substring(0, 50)}...</p>
          <div class="d-flex justify-content-between align-items-center mt-3">
            <span class="fw-bold text-success fs-4">S/ ${producto.precio.toFixed(2)}</span>
            <small class="ms-1" style="font-size: 0.75rem; color: #159224; font-weight: bold;">x Kg</small>
          </div>
          <div class="d-grid gap-2 mt-3">
            <button class="btn btn-outline-success btn-mostrar-detalle" data-id="${producto.id}">
              Comprar
            </button>
          </div>
        </div>
      </div>
    </div>`;
}
export function mostrarModalDetalles() {
    return `
    <div class="modal fade" id="detalleModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
        
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title" id="producto-nombre"></h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body text-center">
            <img src="" id="producto-img-modal" class="img-fluid rounded mb-3" style="max-height: 250px;">
            <p id="producto-descripcion" class="text-muted"></p>
            <h4 class="text-success fw-bold" id="producto-precio-modal"></h4>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            <button type="button" class="btn btn-success">Agregar al Carrito</button>
          </div>
        </div>
      </div>
    </div>`;
}
function mostrarDetalle(productoId) {
    const producto = productos.find(p => p.id === productoId);    
    if (producto) {
        //Inyectamos los datos en el modal antes de mostrarlo
        document.getElementById("producto-nombre").textContent = producto.nombre;
        document.getElementById("producto-descripcion").textContent = producto.descripcion;
        document.getElementById("producto-img-modal").src = producto.imagen;
        document.getElementById("producto-precio-modal").textContent = `Precio: S/ ${producto.precio.toFixed(2)}`;

        //Mostramos el modal usando la librería de Bootstrap instalada
        const modalElement = document.getElementById('detalleModal');
        const modalBus = new bootstrap.Modal(modalElement);
        modalBus.show();
    }
}
export function configuracionPrincipalEventos() {
    // Usamos delegación de eventos para que siempre funcione
    document.addEventListener('click', (evento) => {
        if (evento.target.classList.contains('btn-mostrar-detalle')) {
            const id = parseInt(evento.target.dataset.id);
            mostrarDetalle(id);
        }
        const form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que la página se recargue

            
            // Aquí capturaras los datos
            const datos = {
                nombre: document.getElementById('nombre').value,
                email: document.getElementById('email').value,
                mensaje: document.getElementById('mensaje').value
            };

            console.log("Formulario enviado:", datos);
            // MUESTRA mensaje de éxito
            const alerta = document.getElementById('mensaje-exito');
            alerta.classList.remove('d-none');
            form.reset(); // Limpia los campos

            // Oculta la alerta después de 5 segundos
            setTimeout(() => {
                alerta.classList.add('d-none');
            }, 5000);
        });
    }
    });
  

    // LÓGICA PARA EL FORMULARIO DE CONTACTO
    
}
export function mostrarFormularioContacto(){
    return `
    <section id="contacto" class="py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-md-8 col-lg-6">
            <div class="card shadow border-0">
              <div class="card-body p-4">
                <h2 class="text-center fw-bold text-success mb-4">Contáctate con nosotros</h2>
                <form id="contact-form">
                  <div class="mb-3">
                    <label for="nombre" class="form-label">Nombre completo</label>
                    <input type="text" class="form-control" id="nombre" placeholder="Ingrese su nombre completo" required>
                  </div>
                  <div class="mb-3">
                    <label for="email" class="form-label">Correo electrónico</label>
                    <input type="email" class="form-control" id="email" placeholder="Ingrese su correo electrónico porfavor" required>
                  </div>
                  <div class="mb-3">
                    <label for="mensaje" class="form-label">Mensaje</label>
                    <textarea class="form-control" id="mensaje" rows="4" placeholder="¿Cómo podemos ayudarte?" required></textarea>
                  </div>
                  <div class="d-grid">
                    <button type="submit" class="btn btn-success btn-lg">Enviar Mensaje</button>
                  </div>
                </form>
                <div id="mensaje-exito" class="alert alert-success mt-3 d-none" role="alert">
                  ¡Gracias! Tu mensaje ha sido enviado correctamente.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    `;
}






























