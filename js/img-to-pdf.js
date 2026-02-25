function imgToPdf() {
    const file = document.getElementById("imgToPdfInput").files[0];
    if (!file) return alert("Please select an image!");

    const reader = new FileReader();
    reader.onload = function (e) {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF();
        pdf.addImage(e.target.result, 'JPEG', 10, 10, 180, 160);
        pdf.save("converted.pdf");
    }
    reader.readAsDataURL(file);
}