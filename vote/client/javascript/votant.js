document.addEventListener("DOMContentLoaded", () => {
    const socket = io();
    const voteButtonsContainer = document.getElementById("vote-buttons");
    const voteStatus = document.getElementById("vote-status");
    const voteButtons = document.querySelectorAll(".vote-button");
    const voteTitle = document.getElementById("vote-title");
    const chartCanvas = document.getElementById("myChart");

    let voteChart;

    const initializeChart = () => {
        if (voteChart) {
            voteChart.destroy();
        }
        voteChart = new Chart(chartCanvas.getContext("2d"), {
            type: "bar",
            data: {
                labels: ["Pour", "Contre", "NPPV", "Abstention"],
                datasets: [{
                    label: "nombre de votes",
                    data: [0, 0, 0, 0], // Départ à 0
                    backgroundColor: ["#ff6384", "#ff6384", "#ff6384", "#ff6384"]
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    };

    const updateChart = (votes) => {
        if (!voteChart) {
            initializeChart();
        }
        voteChart.data.datasets[0].data = [votes.pour, votes.contre, votes.nppv, votes.abstention];
        voteChart.update();
    };



    socket.on("voteStatus", (isOpen, voteText) => {
        

        if (isOpen) {
            voteButtonsContainer.style.display = "block";
            voteStatus.textContent = `Vote ouvert : ${voteText}`;
        } else {
            voteButtonsContainer.style.display = "none";
            voteStatus.textContent = "Aucun vote ouvert";
        }
    });

    voteButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            const voteType = event.target.dataset.vote;
            socket.emit("vote-cast", voteType);

            voteStatus.textContent = `Vous avez voté "${button.textContent}"`;
        });
    });

    socket.on("vote-closed", ({votes, question}) => {
        const voteTitle = document.getElementById("vote-title");
        voteTitle.textContent = `Résultats pour "${question}"`;
        voteTitle.style.display = "block";

        const chartCanvas = document.getElementById("myChart");
        chartCanvas.style.display = "block";

        updateChart(votes);

        document.querySelector(".vote-button").forEach(button  => {
            button.disabled = true;
        });
    });
    
    socket.on("vote-ended", (votes) => {
        document.getElementById("vote-results").style.display = "block";
        document.getElementById("vote-title").style.display = "block";
        document.getElementById("myChart").style.display = "block";

        updateChart(votes);
    });

    socket.on("reset-vote", () => {
        document.getElementById("vote-results").style.display = "none";
        document.getElementById("vote-title").style.display = "none";
        document.getElementById("myChart").style.display = "none";
    });

    socket.on("vote-error", (message) => {
        alert(message);
    });
    initializeChart();

});