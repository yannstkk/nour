const allLabels = ['Pour', 'Contre', 'NPPV', 'Abstention'];
const initialData = [0, 0, 0, 0];

document.addEventListener('DOMContentLoaded', () => {
    const chartCanvas = document.getElementById('myChart');

    const ctxt = chartCanvas.getContext('2d');

    window.myChart = new Chart(ctxt, {
            type: 'bar',
            data: {
                labels: allLabels,
                datasets: [{
                    label: "Nombre de votes",
                    data: initialData,
                    backgroundColor: 'rgba(255, 99, 132, 0.5)',
                    borderColor: 'rgba(255,99,132,1)',
                    borderWidth: 1
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: false,
                maintainAspectRatio: false,
                scales: {
                    x: { beginAtZero: true,
                        max: 10,
                        ticks: {
                            stepSize: 1,
                            font: {size : 10}
                      }
                    }
                }
            }
        });
});

window.updateChart = (votes) => {
        window.myChart.data.datasets[0].data = [votes.pour, votes.contre, votes.nppv, votes.abstention];
        window.myChart.update();
};