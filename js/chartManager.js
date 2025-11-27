// Gestión de gráficos
const ChartManager = {
    miGrafico: null,
    
    // Colores para los gráficos
    coloresFondo: [
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(75, 192, 192, 0.6)',
        'rgba(153, 102, 255, 0.6)',
        'rgba(255, 159, 64, 0.6)',
        'rgba(199, 199, 199, 0.6)',
        'rgba(83, 102, 255, 0.6)',
        'rgba(255, 99, 255, 0.6)',
        'rgba(99, 255, 132, 0.6)',
        'rgba(255, 206, 186, 0.6)',
        'rgba(175, 192, 192, 0.6)'
    ],
    
    coloresBorde: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
        'rgba(199, 199, 199, 1)',
        'rgba(83, 102, 255, 1)',
        'rgba(255, 99, 255, 1)',
        'rgba(99, 255, 132, 1)',
        'rgba(255, 206, 186, 1)',
        'rgba(175, 192, 192, 1)'
    ],
    
    // Crear o actualizar gráfico
    actualizarGrafico: function(config) {
        // Destruir gráfico anterior si existe
        if (this.miGrafico) {
            this.miGrafico.destroy();
        }
        
        // Crear nuevo gráfico
        const ctx = document.getElementById('miGrafico').getContext('2d');
        this.miGrafico = new Chart(ctx, {
            type: config.tipo,
            data: {
                labels: config.etiquetas,
                datasets: [{
                    label: 'Ventas ($)',
                    data: config.datos,
                    backgroundColor: this.coloresFondo,
                    borderColor: this.coloresBorde,
                    borderWidth: 1
                }]
            },
            options: this.obtenerOpciones(config.tipo, config.titulo)
        });
    },
    
    // Obtener opciones según el tipo de gráfico
    obtenerOpciones: function(tipo, titulo) {
        const esCircular = tipo === 'pie' || tipo === 'doughnut';
        const esRadar = tipo === 'radar';
        
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: titulo,
                    font: {
                        size: 18
                    }
                },
                legend: {
                    display: esCircular,
                    position: 'right'
                }
            },
            scales: !esCircular && !esRadar ? {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            } : {}
        };
    }
};