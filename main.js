document.addEventListener("DOMContentLoaded", function () {


    // FILTROS DEL CATÁLOGO


    const filtros = document.querySelectorAll(".filtro");
    const productos = document.querySelectorAll(".producto-card[data-categoria]");


    filtros.forEach(function (filtro) {
        filtro.addEventListener("click", function () {


            filtros.forEach(function (boton) {
                boton.classList.remove("activo");
            });


            filtro.classList.add("activo");


            const categoria = filtro.dataset.categoria;


            productos.forEach(function (producto) {
                const coincide =
                    categoria === "todos" ||
                    producto.dataset.categoria === categoria;


                producto.classList.toggle("oculto", !coincide);
            });
        });
    });


    // CARGAR PRODUCTO DESDE EL CATÁLOGO


    const parametros = new URLSearchParams(window.location.search);


    const productoSeleccionado = parametros.get("producto");
    const campoProducto = document.getElementById("producto");


    if (productoSeleccionado && campoProducto) {
        campoProducto.value = productoSeleccionado;
    }


    // MOSTRAR DIRECCIÓN CUANDO SE REALIZA UN PEDIDO


    const tipoSolicitud = document.getElementById("tipoSolicitud");
    const datosEntrega = document.getElementById("datosEntrega");


    if (tipoSolicitud && datosEntrega) {


        const camposEntrega = datosEntrega.querySelectorAll("input");


        function actualizarFormulario() {
            const esPedido = tipoSolicitud.value === "pedido";


            datosEntrega.hidden = !esPedido;


            camposEntrega.forEach(function (campo) {
                campo.required = esPedido;
            });
        }


        tipoSolicitud.addEventListener("change", actualizarFormulario);


        const tipoInicial = parametros.get("tipo");


        if (tipoInicial === "personalizado") {
            tipoSolicitud.value = "personalizado";
        }


        actualizarFormulario();
    }


});
