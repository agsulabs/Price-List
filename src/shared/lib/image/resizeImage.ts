


export const resizeImage = async (file: File, size = 200): Promise<Blob> => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = url;
    });

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    const ratio = Math.min(size / img.width, size / img.height);
    const newWidth = img.width * ratio;
    const newHeight = img.height * ratio;
    const offsetX = (size - newWidth) / 2;
    const offsetY = (size - newHeight) / 2;

    canvas.width = size;
    canvas.height = size;

    ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);

    return new Promise((resolve) =>
        canvas.toBlob((blob) => resolve(blob!), "image/jpeg", 0.9)
    );
};
