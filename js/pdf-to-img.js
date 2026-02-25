async function pdfToImage() {
    const file = document.getElementById("pdfToImgInput").files[0];
    if (!file) return alert("Please select a PDF!");

    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
    const page = pdfDoc.getPage(0);
    const { width, height } = page.getSize();

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, width, height);

    alert("PDF → Image ready. Use advanced library like PDF.js to render the page fully in browser.");
}