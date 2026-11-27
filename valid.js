//REFERENCIAS
//INPUTs PRINCIPALES

const control_name = document.getElementById('nombre');
const control_tel = document.getElementById('telefono');
const control_correo = document.getElementById('correo');
const control_can = document.getElementById('cantidad');

const control_btn_es = document.getElementById('btn_env_sol');

const control_lc = document.getElementById('loader_circle');
const control_tmr_l = document.getElementById('tmr_load');

//ACCESIBILIDAD
//ERRORES DE PEDIDO

const control_err_name = document.getElementById('err_nombre');
const control_err_tel = document.getElementById('err_telefono');
const control_err_correo = document.getElementById('err_correo');
const control_err_can = document.getElementById('err_cantidad');

//CARGA

//INDICADORES VISUALES

function control_valid(control_, err_lbl){
    if (!control_.value == ""){
    if (control_.checkValidity()) {
        border_control_visual(control_, "lightgreen");
        err_lbl.style.display = "none";
        } 
        else {
        border_control_visual(control_, "red");
        err_lbl.style.display = "block";
        }
    }
    else {
        err_lbl.style.display = "none";
        border_control_visual(control_, "transparent");
    }
};

function border_control_visual(control_, color_) {
    control_.style.outline = "3px solid " + color_;
}

//EVENTOS
//INTERACCIÓN CON INPUTs

control_name.addEventListener('input', () => {
    control_valid(control_name, control_err_name)
});

control_tel.addEventListener('input', () => {
    control_valid(control_tel, control_err_tel)
});

control_correo.addEventListener('input', () => {
    control_valid(control_correo, control_err_correo)
});

control_can.addEventListener('input', () => {
    control_valid(control_can, control_err_can)
});

//ENVIAR

let tiempo = 2;
let idinter = null;

function save() {
    console.log("Guardado")
}

function timer_is_finish() {
    idinter = setInterval(() => {
        tiempo--;
        if (tiempo === 0) {
            clearInterval(idinter);
            window.location.href = "index.html";
        }
    }, 1000)
}

document.getElementById('formularioContacto').addEventListener('submit', function(event) {
    event.preventDefault();
    control_lc.style.display = "flex";
    save()
    timer_is_finish()
});
