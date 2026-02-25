function compressImage() {
    const file = document.getElementById("compressInput").files[0];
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
        link.download = "compressed.jpg";
        link.href = canvas.toDataURL("image/jpeg", 0.5); // 50% quality
        link.click();
    }
}