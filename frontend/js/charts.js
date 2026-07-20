let barChart = null;
let pieChart = null;

function updateCharts(result) {

    if (!result) {
        console.error("No chart data received.");
        return;
    }

    const barCanvas = document.getElementById("barChart");
    const pieCanvas = document.getElementById("pieChart");

    if (!barCanvas || !pieCanvas) {
        console.error("Chart canvas not found.");
        return;
    }

    // Destroy previous charts
    if (barChart) {
        barChart.destroy();
    }

    if (pieChart) {
        pieChart.destroy();
    }

    // =========================
    // Bar Chart
    // =========================

    barChart = new Chart(barCanvas.getContext("2d"), {

        type: "bar",

        data: {

            labels: [
                "Semantic",
                "Keyword",
                "Skill",
                "Experience"
            ],

            datasets: [{

                label: "Match Score (%)",

                data: [
                    result.semantic || 0,
                    result.keyword || 0,
                    result.skill || 0,
                    result.experience || 0
                ],

                backgroundColor: [
                    "#4CAF50",
                    "#2196F3",
                    "#FFC107",
                    "#9C27B0"
                ],

                borderRadius: 8

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            scales: {

                y: {

                    beginAtZero: true,

                    max: 100

                }

            }

        }

    });

    // =========================
    // Doughnut Chart
    // =========================

    pieChart = new Chart(pieCanvas.getContext("2d"), {

        type: "doughnut",

        data: {

            labels: [
                "Matched",
                "Remaining"
            ],

            datasets: [{

                data: [
                    result.final || 0,
                    100 - (result.final || 0)
                ],

                backgroundColor: [
                    "#28a745",
                    "#e9ecef"
                ],

                hoverOffset: 8

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}