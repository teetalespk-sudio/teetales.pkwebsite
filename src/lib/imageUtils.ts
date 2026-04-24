
/**
 * Simple background removal tool using Canvas.
 * Detects the background color and makes it transparent.
 */
export async function removeBackground(dataUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = dataUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(dataUrl);

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const { data } = imageData;

      // Sample a pixel from the corner (e.g., top-left) to guess background color
      const bgColor = {
        r: data[0],
        g: data[1],
        b: data[2],
        a: data[3]
      };

      // Tolerance for color matching
      const tolerance = 30;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        // Check if pixel is close to background color
        const diffR = Math.abs(r - bgColor.r);
        const diffG = Math.abs(g - bgColor.g);
        const diffB = Math.abs(b - bgColor.b);

        // If it's a very light color (near white) and we're removing backgrounds, 
        // we can also force-remove whites if specified. 
        // For now, stick to the sampled background color.
        if (diffR < tolerance && diffG < tolerance && diffB < tolerance) {
          data[i + 3] = 0; // Make transparent
        }
      }

      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(dataUrl);
  });
}
