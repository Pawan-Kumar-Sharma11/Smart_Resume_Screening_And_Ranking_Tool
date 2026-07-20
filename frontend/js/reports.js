const candidates = JSON.parse(localStorage.getItem("candidates")) || [];

// ---------------- PDF ----------------

function exportPDF() {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("AI Resume Screening Report", 20, 20);

    let y = 40;

    candidates.forEach((c, i) => {

        doc.text(
            `${i + 1}. ${c.name} | ${c.score}% | ${c.recommendation}`,
            20,
            y
        );

        y += 10;

    });

    doc.save("Candidates_Report.pdf");

}

// ---------------- Excel ----------------

function exportExcel() {

    const worksheet = XLSX.utils.json_to_sheet(candidates);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Candidates"
    );

    XLSX.writeFile(
        workbook,
        "Candidates_Report.xlsx"
    );

}

// ---------------- CSV ----------------

function exportCSV() {

    let csv = "Name,Email,Phone,ATS Score,Recommendation\n";

    candidates.forEach(c => {

        csv += `${c.name},${c.email},${c.phone},${c.score},${c.recommendation}\n`;

    });

    const blob = new Blob([csv], {
        type: "text/csv"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "Candidates_Report.csv";

    a.click();

    URL.revokeObjectURL(url);

}