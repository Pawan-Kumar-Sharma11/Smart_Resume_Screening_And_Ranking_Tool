const API="http://127.0.0.1:8000";

let jobs=[];

let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

showJobs();

function showJobs() {

    let html = "";

    jobs.forEach(job => {

        html += `
        <div class="card mt-3 shadow-sm">
            <div class="card-body">
                <h4>${job.title}</h4>
                <h6 class="text-muted">${job.company}</h6>
                <p>${job.description.substring(0, 200)}...</p>
            </div>
        </div>
        `;

    });

    document.getElementById("jobsList").innerHTML = html;
}

function showJobs() {

    let html = "";

    jobs.forEach(job => {

        html += `
        <div class="card mt-3 shadow-sm">
            <div class="card-body">
                <h4>${job.title}</h4>
                <h6 class="text-muted">${job.company}</h6>
                <p>${job.description.substring(0, 200)}...</p>
            </div>
        </div>
        `;

    });

    document.getElementById("jobsList").innerHTML = html;
}