// Datos originales de la aplicación (simulando base de datos)
const datosAplicacion = {
    meses: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
           'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
    ventas: [45000, 52000, 48000, 61000, 58000, 67000, 
            72000, 69000, 75000, 82000, 78000, 85000]
};

// Funciones para gestionar datos
const DataManager = {
    // Obtener datos actuales del formulario
    obtenerDatosFormulario: function() {
        const ventas = [];
        datosAplicacion.meses.forEach((mes, index) => {
            const valor = parseFloat(document.getElementById(`venta_${index}`).value) || 0;
            ventas.push(valor);
        });
        return ventas;
    },
    
    // Generar inputs para cada mes
    generarInputsDatos: function() {
        const container = document.getElementById('dataInputs');
        container.innerHTML = '';
        
        datosAplicacion.meses.forEach((mes, index) => {
            const div = document.createElement('div');
            div.innerHTML = `
                <label>${mes}:</label>
                <input type="number" id="venta_${index}" value="0" min="0" step="1000">
            `;
            container.appendChild(div);
        });
    },
    
    // Cargar datos de ejemplo
    cargarDatosEjemplo: function() {
        datosAplicacion.ventas.forEach((valor, index) => {
            const input = document.getElementById(`venta_${index}`);
            if (input) {
                input.value = valor;
            }
        });
    },
    
    // Obtener configuracion del formulario
    obtenerConfiguracion: function() {
        return {
            tipo: document.getElementById('chartType').value,
            titulo: document.getElementById('chartTitle').value,
            datos: this.obtenerDatosFormulario(),
            etiquetas: datosAplicacion.meses
        };
    }
};