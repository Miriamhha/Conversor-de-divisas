const tasas = {
    "USD": 3.85,
    "EUR": 4.12
};

//Obtenemos elementos del DOM

const montoIngresado = document.getElementById('monto');
const monedaSeleccionada = document.getElementById('moneda');
const convertirBtn = document.getElementById('convertir-btn');
const limpiarBtn = document.getElementById('limpiar-btn');
const tablaHistorial = document.getElementById('historialTabla');


function convertir(monto, moneda, tasasDeCambio){
    if(tasasDeCambio[moneda]){
        return monto * tasasDeCambio[moneda];
    }
    return 0;
}

//localstorage
const clave_historial = 'historial_conversiones';
function getHistorial(){
    const historialString = localStorage.getItem(clave_historial);
    return JSON.parse(historialString) || [];
}


function guardarEnHistorial(registro){
    const historial = getHistorial();
    historial.push(registro);
    localStorage.setItem(clave_historial, JSON.stringify(historial));
}

function mostrarHistorial (){
    tablaHistorial.innerHTML= '';
    const historial = getHistorial();
    historial.forEach(registro => {
        const fila = document.createElement('tr');
        const celdaFecha = document.createElement('td');
        celdaFecha.textContent = new Date(registro.fecha).toLocaleString('es-PE');

        const celdaMonto = document.createElement('td');
        celdaMonto.textContent = registro.monto.toFixed(2);

        const celdaMoneda = document.createElement('td');
        celdaMoneda.textContent = registro.moneda;

        const celdaResultado = document.createElement('td');
        celdaResultado.textContent = registro.resultado.toFixed(2);

        //agregando filas 

        fila.appendChild(celdaFecha);
        fila.appendChild(celdaMonto);
        fila.appendChild(celdaMoneda);
        fila.appendChild(celdaResultado);

        tablaHistorial.appendChild(fila);
    });
}


document.addEventListener('DOMContentLoaded', () =>{
    mostrarHistorial();
});

convertirBtn.addEventListener('click', () => {
    const monto = parseFloat(montoIngresado.value);
    const moneda = monedaSeleccionada.value;

    if(isNaN(monto) || monto <=0){
        alert ('por favor, ingresa un monto valido');
        return;
    }
    const resultado = convertir(monto, moneda, tasas);

    const registro ={
        fecha: new Date().toISOString(),
        monto: monto,
        moneda: moneda,
        resultado: resultado
    };

    guardarEnHistorial(registro);
    mostrarHistorial();

    montoIngresado.value = '';
});

limpiarBtn.addEventListener('click', () => {
    localStorage.removeItem(clave_historial);

    mostrarHistorial();
});