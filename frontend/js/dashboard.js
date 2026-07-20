const API = "http://127.0.0.1:8000";

// Store uploaded candidate globally
let uploadedCandidate = null;

let candidates =
JSON.parse(localStorage.getItem("candidates")) || [];
// ---------------------------
// Upload Resume
// ---------------------------
// ---------------------------
// Upload Resume
// ---------------------------
async function uploadResume() {

    const fileInput = document.getElementById("resumeFile");

    if (fileInput.files.length === 0) {
        alert("Please select a resume.");
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    try {

        const response = await fetch(`${API}/upload`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        console.log("Screening Response:", data);

        if (!data.success) {
            alert(data.message);
            return;
        }

        uploadedCandidate = data.candidate;

        document.getElementById("uploadStatus").innerHTML =
            `<div class="alert alert-success">
                Resume uploaded successfully.<br>
                Candidate: <b>${uploadedCandidate.name}</b>
            </div>`;

    } catch (err) {

        console.log(err);

        alert("Unable to upload resume.");

    }

}
async function screenResume() {

    if (!uploadedCandidate) {
        alert("Please upload a resume first.");
        return;
    }

    const jobDescription =
        document.getElementById("jobDescription").value;

    if (jobDescription.trim() === "") {
        alert("Please paste the Job Description.");
        return;
    }

    try {

        const response = await fetch(`${API}/screen`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                candidate: uploadedCandidate,

                job_description: jobDescription

            })

        });

        const data = await response.json();

        if (!response.ok) {

            alert("Screening failed.");

            return;

        }

        // ATS Card

        document.getElementById("atsScore").innerText =
            data.final + "%";

        document.getElementById("semantic").innerText =
            data.semantic + "%";

        document.getElementById("keyword").innerText =
            data.keyword + "%";

        document.getElementById("skill").innerText =
            data.skill + "%";

        document.getElementById("experience").innerText =
            data.experience + "%";

        document.getElementById("recommendation").innerText =
            data.recommendation;

        // Save Candidate

        const existingIndex = candidates.findIndex(
    c => c.email === uploadedCandidate.email
);

const newCandidate = {
    name: uploadedCandidate.name,
    email: uploadedCandidate.email,
    phone: uploadedCandidate.phone,
    score: data.final,
    recommendation: data.recommendation
};

if (existingIndex !== -1) {

    // Update existing candidate
    candidates[existingIndex] = newCandidate;

} else {

    // Add only if new
    candidates.push(newCandidate);

}

localStorage.setItem(
    "candidates",
    JSON.stringify(candidates)
);

localStorage.setItem(

    "candidates",

    JSON.stringify(candidates)

);

        // Update UI

        updateTable();

        updateDashboard()
        if(candidates.length){

const best =

candidates.reduce(

(a,b)=>

a.score>b.score

?

a

:

b

);

document.getElementById("bestCandidate").innerHTML=

`${best.name}

(${best.score}%)`;

};

        updateInsights(data);

        document.getElementById("activityLog").innerHTML=

`

<li>

${uploadedCandidate.name}

screened with

${data.final}%

ATS Score

</li>

`;

       if (typeof updateCharts === "function") {
    updateCharts(data);
}

    }

    catch(error){

        console.error(error);

        alert("Unable to connect to server.");

    }

}

function updateTable(){

    candidates.sort((a,b)=>b.score-a.score);

    let html="";

    candidates.forEach((c,index)=>{

        html += `
<tr>

<td>${index + 1}</td>

<td>${c.name}</td>

<td>${c.score}%</td>

<td>

<span class="${
c.score>=80
?"badge bg-success":
c.score>=60
?"badge bg-warning text-dark":
"badge bg-danger"
}">

${c.recommendation}

</span>

</td>

<td>

<button
class="btn btn-primary btn-sm"
onclick="viewCandidate(${index})">

View

</button>

</td>

</tr>
`;
    });

    document.getElementById("candidateTable").innerHTML=html;

}
function updateDashboard() {

    document.getElementById("candidateCount").innerText =
        candidates.length;

    document.getElementById("totalCandidates").innerText =
        candidates.length;

    if (candidates.length === 0) {

        document.getElementById("avgATS").innerText = "0%";

        return;
    }

    const avg =
        candidates.reduce(
            (sum, c) => sum + c.score,
            0
        ) / candidates.length;

    document.getElementById("avgATS").innerText =
        avg.toFixed(1) + "%";

    const shortlisted =
        candidates.filter(
            c => c.score >= 70
        ).length;

    document.getElementById("shortlisted").innerText =
        shortlisted;
}


function updateInsights(data){

    document.getElementById("insights").innerHTML =

    `

    <li>Overall ATS Score : ${data.final}%</li>

    <li>${data.recommendation}</li>

    <li>Semantic Match : ${data.semantic}%</li>

    <li>Keyword Match : ${data.keyword}%</li>

    <li>Skill Match : ${data.skill}%</li>

    <li>Experience Match : ${data.experience}%</li>

    `;

}

function searchCandidate(){

    const value=

        document.getElementById("search")

        .value

        .toLowerCase();

    const rows=

        document.querySelectorAll(

            "#candidateTable tr"

        );

    rows.forEach(row=>{

        row.style.display=

            row.innerText

            .toLowerCase()

            .includes(value)

            ? ""

            : "none";

    });

}

function viewCandidate(index){

const c = candidates[index];

document.getElementById("candidateDetails").innerHTML =

`

<div class="row">

<div class="col-md-6">

<h5>Name</h5>

<p>${c.name}</p>

</div>

<div class="col-md-6">

<h5>Email</h5>

<p>${c.email}</p>

</div>

</div>

<hr>

<div class="row">

<div class="col-md-6">

<h5>Phone</h5>

<p>${c.phone}</p>

</div>

<div class="col-md-6">

<h5>ATS Score</h5>

<p>${c.score}%</p>

</div>

</div>

<hr>

<h5>Recommendation</h5>

<p>${c.recommendation}</p>

`;

new bootstrap.Modal(

document.getElementById("candidateModal")

).show();

}

updateTable();
updateDashboard();

if (candidates.length) {

    const best = candidates.reduce(
        (a, b) => a.score > b.score ? a : b
    );

    document.getElementById("bestCandidate").innerHTML =
        `${best.name} (${best.score}%)`;
    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

document.getElementById("jobCount").innerText = jobs.length;
}
