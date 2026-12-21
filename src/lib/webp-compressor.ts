export interface WebPCompressionResult {
  blob: Blob;
  file: File;
  dataUrl: string;
  width: number;
  height: number;
  originalKb: number;
  webpKb: number;
  savingsPct: number;
}

export interface CompressOptions {
  maxDimension?: number;
  quality?: number;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("No se pudo leer la imagen seleccionada."));
    img.src = src;
  });
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("No se pudo generar la vista previa WebP."));
      }
    };
    reader.onerror = () => reject(new Error("Error leyendo el archivo WebP."));
    reader.readAsDataURL(blob);
  });
}

/**
 * Direct Client-Side Image Compressor & WebP Converter.
 * Resizes proportionally to `maxDimension` and encodes as `image/webp` via Canvas API.
 */
export async function compressImageToWebP(
  inputFile: File,
  options: CompressOptions = {}
): Promise<WebPCompressionResult> {
  const maxDimension = options.maxDimension ?? 1600;
  const quality = Math.min(0.95, Math.max(0.4, options.quality ?? 0.82));

  const objectUrl = URL.createObjectURL(inputFile);
  try {
    const img = await loadImage(objectUrl);

    let targetW = img.naturalWidth || img.width;
    let targetH = img.naturalHeight || img.height;

    if (targetW > maxDimension || targetH > maxDimension) {
      if (targetW >= targetH) {
        targetH = Math.round((targetH * maxDimension) / targetW);
        targetW = maxDimension;
      } else {
        targetW = Math.round((targetW * maxDimension) / targetH);
        targetH = maxDimension;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, targetW);
    canvas.height = Math.max(1, targetH);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Tu navegador no soporta conversión Canvas 2D.");
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error("Error al codificar la imagen en WebP."));
        },
        "image/webp",
        quality
      );
    });

    const baseName = inputFile.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "") || "ownet-foto";

    const webpFile = new File([blob], `${baseName}.webp`, {
      type: "image/webp",
      lastModified: Date.now(),
    });

    const dataUrl = await blobToDataUrl(blob);
    const originalKb = Math.max(1, Math.round(inputFile.size / 1024));
    const webpKb = Math.max(1, Math.round(blob.size / 1024));
    const savingsPct = Math.max(
      0,
      Math.round(((inputFile.size - blob.size) / Math.max(1, inputFile.size)) * 100)
    );

    return {
      blob,
      file: webpFile,
      dataUrl,
      width: canvas.width,
      height: canvas.height,
      originalKb,
      webpKb,
      savingsPct,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
