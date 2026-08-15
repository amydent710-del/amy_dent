// Variable Global para almacenar tu número de WhatsApp real
const TELEFONO_WHATSAPP = "593939118021";

// ==========================================
// 1. LÓGICA DEL CARRITO DE COMPRAS/PRESUPUESTOS
// ==========================================
let carrito = [];

function agregarAlCarrito(nombre, precio) {
    const itemExistente = carrito.find(item => item.nombre === nombre);
    
    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    
    actualizarInterfazCarrito();
}

function removerDelCarrito(nombre) {
    carrito = carrito.filter(item => item.nombre !== nombre);
    actualizarInterfazCarrito();
}

function actualizarInterfazCarrito() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotalVal = document.getElementById('cart-total-val');
    
    if (!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = '';
    
    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">No has seleccionado ningún procedimiento aún.</p>';
        if (cartCount) cartCount.textContent = '0';
        if (cartTotalVal) cartTotalVal.textContent = '$0.00';
        return;
    }
    
    let total = 0;
    let totalItems = 0;
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        totalItems += item.cantidad;
        
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item-added');
        itemElement.innerHTML = `
            <span>${item.nombre} ${item.cantidad > 1 ? `x${item.cantidad}` : ''}</span>
            <span>$${subtotal.toFixed(2)} 
                <button class="btn-remove" onclick="removerDelCarrito('${item.nombre}')" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </span>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
    
    if (cartCount) cartCount.textContent = totalItems;
    if (cartTotalVal) cartTotalVal.textContent = `$${total.toFixed(2)}`;
}

function enviarPresupuestoWhatsApp() {
    if (carrito.length === 0) {
        alert('Por favor, añade al menos un procedimiento para generar una cotización.');
        return;
    }
    
    let mensaje = "¡Hola Amy Dent! 👋 Me gustaría consultar por el siguiente presupuesto de tratamientos:\n\n";
    let total = 0;
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        mensaje += `🦷 *${item.nombre}* ${item.cantidad > 1 ? `(x${item.cantidad})` : ''} - $${subtotal.toFixed(2)}\n`;
    });
    
    mensaje += `\n💵 *Total Estimado: $${total.toFixed(2)}*\n\n`;
    mensaje += "¿Tienen disponibilidad de citas para evaluar estos procedimientos?";
    
    const urlMensaje = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    window.open(urlMensaje, '_blank');
}


// ==========================================
// 2. LÓGICA DEL CARRUSEL DE NOTICIAS (10 SEGUNDOS)
// ==========================================
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
let sliderInterval = null;

function mostrarSlide(index) {
    if (slides.length === 0) return;

    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlideIndex].classList.add('active');
}

function cambiarSlide(direccion) {
    if (slides.length === 0) return;
    clearInterval(sliderInterval); // Reinicia el contador si el usuario hace clic manual
    mostrarSlide(currentSlideIndex + direccion);
    sliderInterval = setInterval(() => cambiarSlide(1), 10000); 
}

// Inicializar carrusel automático de manera segura si existen elementos
if (slides.length > 0) {
    mostrarSlide(currentSlideIndex);
    sliderInterval = setInterval(() => cambiarSlide(1), 10000);
}


// ==========================================
// 3. ENVIAR FORMULARIO DE CONTACTO A WHATSAPP
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const formularioContacto = document.getElementById('formularioContacto');
    
    if (formularioContacto) {
        formularioContacto.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const nombre = document.getElementById('nombreContacto').value;
            const correo = document.getElementById('correoContacto').value;
            const telefono = document.getElementById('telefonoContacto').value;
            const mensajeTexto = document.getElementById('mensajeContacto').value;
            
            let mensajeWhatsApp = `¡Hola Amy Dent! 🌟 He enviado mis datos desde el formulario web:\n\n`;
            mensajeWhatsApp += `👤 *Nombre:* ${nombre}\n`;
            mensajeWhatsApp += `📧 *Correo:* ${correo}\n`;
            mensajeWhatsApp += `📱 *Teléfono:* ${telefono}\n`;
            mensajeWhatsApp += `📝 *Consulta:* ${mensajeTexto}`;
            
            const urlFormulario = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensajeWhatsApp)}`;
            window.open(urlFormulario, '_blank');
        });
    }
});
