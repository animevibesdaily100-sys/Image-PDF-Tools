function jpgToPng() {
    const file = document.getElementById("jpgInput").files[0];
    if (!file) return alert("Please select an image!");
    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = function () {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const link = document.createElement("a");
        link.download = "converted.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    }
}