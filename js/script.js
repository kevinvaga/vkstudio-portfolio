// ==================== EFECTO HOVER EN EL TÍTULO PRINCIPAL ==================== // Bloque para cambiar el color del título al pasar el mouse

function cambiarColor(elemento) { // Función que recibe un elemento HTML
    elemento.style.color = "red"; // Cambia el color del texto a rojo al pasar el mouse
} // Cierra cambiarColor

function restaurarColor(elemento) { // Función que restaura el color original del título
    elemento.style.color = "#60a5fa"; // Vuelve al azul claro que combina con el fondo azulgrana
} // Cierra restaurarColor

const tituloPrincipal = document.getElementById("titulo-principal"); // Busca el elemento con id="titulo-principal"

if (tituloPrincipal) { // Verifica que el elemento exista antes de agregar eventos
    tituloPrincipal.addEventListener("mouseover", function () { // Cuando el mouse entra encima del título...
        cambiarColor(tituloPrincipal); // ...llama a cambiarColor
    }); // Cierra el evento mouseover

    tituloPrincipal.addEventListener("mouseout", function () { // Cuando el mouse sale del título...
        restaurarColor(tituloPrincipal); // ...llama a restaurarColor
    }); // Cierra el evento mouseout
} // Cierra el if (tituloPrincipal)

// ==================== LÓGICA DE NAVEGACIÓN POR PESTAÑAS ==================== // Bloque para alternar entre las 3 pestañas

const botonesPestana = document.querySelectorAll(".tab-btn"); // Obtiene todos los botones de pestaña
const panelesContenido = document.querySelectorAll(".tab-contenido"); // Obtiene todos los paneles de contenido

botonesPestana.forEach(function (boton) { // Recorre cada botón de pestaña
    boton.addEventListener("click", function () { // Escucha el clic en el botón actual
        const idPestanaObjetivo = boton.getAttribute("data-tab"); // Lee el valor de data-tab ("tibu", "conurbano" o "gamerfisura")

        botonesPestana.forEach(function (btn) { // Recorre todos los botones...
            btn.classList.remove("activa"); // ...y quita la clase "activa"
        }); // Cierra limpieza de botones

        panelesContenido.forEach(function (panel) { // Recorre todos los paneles...
            panel.classList.remove("activa"); // ...y los oculta quitando "activa"
        }); // Cierra ocultado de paneles

        boton.classList.add("activa"); // Marca como activo el botón clickeado
        const panelObjetivo = document.getElementById(idPestanaObjetivo); // Busca el panel con el ID correspondiente
        if (panelObjetivo) { // Comprueba que el panel exista
            panelObjetivo.classList.add("activa"); // Muestra el panel seleccionado
        } // Cierra comprobación del panel
    }); // Cierra evento click
}); // Cierra forEach de botonesPestana