const candidates = JSON.parse(localStorage.getItem("candidates")) || [];

let html = "";

candidates.forEach(c => {

html += `

<tr>

<td>${c.name}</td>

<td>${c.email}</td>

<td>${c.phone}</td>

<td>${c.score}%</td>

<td>${c.recommendation}</td>

</tr>

`;

});

document.getElementById("candidateBody").innerHTML = html;