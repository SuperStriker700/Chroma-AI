export interface SkyOpticalMetrics {
  darkSkyRatio: number;
  brightStarPoints: number;
  averageLuminance: number;
  dominantHue: 'night-indigo' | 'warm-indoor' | 'daylight' | 'crimson' | 'neutral';
}

/**
 * Computes fast optical photometry on a base64 image using an offscreen canvas.
 * Detects night-sky darkness ratio and pinpoint star contrast so the backend
 * can distinguish night-sky captures from indoor/daylight non-celestial photos.
 */
export async function analyzeImageOpticalMetrics(
  base64DataUrl: string
): Promise<SkyOpticalMetrics> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const sampleSize = 128;
        const canvas = document.createElement('canvas');
        canvas.width = sampleSize;
        canvas.height = sampleSize;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return resolve({
            darkSkyRatio: 0.5,
            brightStarPoints: 5,
            averageLuminance: 40,
            dominantHue: 'night-indigo',
          });
        }

        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
        const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);
        const totalPixels = sampleSize * sampleSize;

        let darkCount = 0;
        let brightPointCount = 0;
        let totalLum = 0;
        let totalR = 0;
        let totalG = 0;
        let totalB = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

          totalLum += lum;
          totalR += r;
          totalG += g;
          totalB += b;

          if (lum < 65) {
            darkCount++;
          } else if (lum > 180) {
            brightPointCount++;
          }
        }

        const darkSkyRatio = darkCount / totalPixels;
        const averageLuminance = totalLum / totalPixels;
        const avgR = totalR / totalPixels;
        const avgG = totalG / totalPixels;
        const avgB = totalB / totalPixels;

        let dominantHue: SkyOpticalMetrics['dominantHue'] = 'neutral';
        if (avgR > avgG * 1.4 && avgR > avgB * 1.4) {
          dominantHue = 'crimson';
        } else if (averageLuminance > 115) {
          dominantHue = avgR > avgB ? 'warm-indoor' : 'daylight';
        } else if (avgB >= avgR * 0.9) {
          dominantHue = 'night-indigo';
        }

        resolve({
          darkSkyRatio: Number(darkSkyRatio.toFixed(3)),
          brightStarPoints: brightPointCount,
          averageLuminance: Number(averageLuminance.toFixed(1)),
          dominantHue,
        });
      } catch {
        resolve({
          darkSkyRatio: 0.5,
          brightStarPoints: 5,
          averageLuminance: 40,
          dominantHue: 'night-indigo',
        });
      }
    };
    img.onerror = () => {
      resolve({
        darkSkyRatio: 0.5,
        brightStarPoints: 5,
        averageLuminance: 40,
        dominantHue: 'night-indigo',
      });
    };
    img.src = base64DataUrl;
  });
}
