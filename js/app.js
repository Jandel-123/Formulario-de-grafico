// Lógica principal de la aplicación
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar inputs cuando carga la página
    DataManager.generarInputsDatos();
    
    // Configurar event listeners
    document.getElementById('updateChartBtn').addEventListener('click', function() {
        const config = DataManager.obtenerConfiguracion();
        ChartManager.actualizarGrafico(config);
    });
    
    document.getElementById('loadExampleBtn').addEventListener('click', function() {
        DataManager.cargarDatosEjemplo();
        const config = DataManager.obtenerConfiguracion();
        ChartManager.actualizarGrafico(config);
    });
    
    // Cargar datos de ejemplo al inicio
    DataManager.cargarDatosEjemplo();
    const config = DataManager.obtenerConfiguracion();
    ChartManager.actualizarGrafico(config);
});