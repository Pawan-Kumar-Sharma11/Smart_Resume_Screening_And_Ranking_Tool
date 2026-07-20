const candidates = JSON.parse(localStorage.getItem("candidates")) || [];

document.getElementById("totalCandidate").innerText = candidates.length;

let total = 0;
let highest = 0;

candidates.forEach(c => {

    total += c.score;

    if (c.score > highest)
        highest = c.score;

});

const average = candidates.length
    ? (total / candidates.length).toFixed(2)
    : 0;

document.getElementById("averageScore").innerText = average + "%";

document.getElementById("highestScore").innerText = highest + "%";

const shortlisted = candidates.filter(c => c.score >= 70).length;
const rejected = candidates.length - shortlisted;

// ---------- Bar Chart ----------

new Chart(document.getElementById("barChart"), {

    type: "bar",

    data: {

        labels: candidates.map(c => c.name),

        datasets: [{

            label: "ATS Score",

            data: candidates.map(c => c.score)

        }]

    },

    options: {

        scales: {

            y: {

                beginAtZero: true,

                max: 100

            }

        }

    }

});

// ---------- Pie Chart ----------

new Chart(document.getElementById("pieChart"), {

    type: "pie",

    data: {

        labels: [

            "Shortlisted",

            "Rejected"

        ],

        datasets: [{

            data: [

                shortlisted,

                rejected

            ]

        }]

    }

});