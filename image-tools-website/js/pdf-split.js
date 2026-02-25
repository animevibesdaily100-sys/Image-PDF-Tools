async function splitPdf() {
    const file = document.getElementById("pdfSplitInput").files[0];
    const pageNum = parseInt(document.getElementById("splitPage").value);
    if (!file || !pageNum) return alert("Select PDF and page number!");

    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
    if (pageNum > pdfDoc.getPageCount()) return alert("Page number too high!");

    const newPdf = await PDFLib.PDFDocument.create();
    const [copiedPage] = await newPdf.copyPages(pdfDoc, [pageNum - 1]);
    newPdf.addPage(copiedPage);

    const pdfBytes = await newPdf.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "split_page.pdf";
    link.click();
}