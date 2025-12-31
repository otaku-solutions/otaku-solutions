import { Page } from 'playwright';
import { ColorAnalysis } from '../types';

interface RawColorData {
  color: string;
  count: number;
  property: string;
}

function rgbToHex(rgb: string): string | null {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return null;

  const r = parseInt(match[1]);
  const g = parseInt(match[2]);
  const b = parseInt(match[3]);

  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function normalizeColor(color: string): string | null {
  if (!color || color === 'transparent' || color === 'rgba(0, 0, 0, 0)') {
    return null;
  }

  if (color.startsWith('#')) {
    return color.toLowerCase();
  }

  if (color.startsWith('rgb')) {
    return rgbToHex(color);
  }

  return null;
}

function getLuminance(hex: string): number {
  const rgb = parseInt(hex.slice(1), 16);
  const r = ((rgb >> 16) & 0xff) / 255;
  const g = ((rgb >> 8) & 0xff) / 255;
  const b = (rgb & 0xff) / 255;

  const [rs, gs, bs] = [r, g, b].map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );

  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function categorizeColor(hex: string, property: string): string {
  const luminance = getLuminance(hex);

  if (property === 'background-color' || property === 'backgroundColor') {
    return 'background';
  }

  if (property === 'color') {
    return 'text';
  }

  if (property === 'border-color' || property === 'borderColor') {
    // High saturation borders are often accent colors
    return 'accent';
  }

  // Fallback based on luminance
  if (luminance > 0.8) return 'background';
  if (luminance < 0.2) return 'text';
  return 'accent';
}

export async function extractColors(page: Page): Promise<ColorAnalysis> {
  const rawColors = await page.evaluate(() => {
    const colorMap = new Map<string, { count: number; property: string }>();
    const elements = document.querySelectorAll('*');

    elements.forEach((el) => {
      const styles = window.getComputedStyle(el);
      const properties = ['color', 'backgroundColor', 'borderColor'];

      properties.forEach((prop) => {
        const value = styles.getPropertyValue(
          prop.replace(/([A-Z])/g, '-$1').toLowerCase()
        );
        if (value && value !== 'rgba(0, 0, 0, 0)' && value !== 'transparent') {
          const key = `${value}|${prop}`;
          const existing = colorMap.get(key);
          if (existing) {
            existing.count++;
          } else {
            colorMap.set(key, { count: 1, property: prop });
          }
        }
      });
    });

    return Array.from(colorMap.entries()).map(([key, data]) => ({
      color: key.split('|')[0],
      count: data.count,
      property: data.property,
    }));
  });

  const colorAnalysis: ColorAnalysis = {
    dominant: [],
    background: [],
    text: [],
    accent: [],
    all: [],
  };

  const processedColors = new Map<string, { count: number; category: string }>();

  for (const raw of rawColors) {
    const hex = normalizeColor(raw.color);
    if (!hex) continue;

    const category = categorizeColor(hex, raw.property);
    const existing = processedColors.get(hex);

    if (existing) {
      existing.count += raw.count;
    } else {
      processedColors.set(hex, { count: raw.count, category });
    }
  }

  // Convert to array and sort by frequency
  const sortedColors = Array.from(processedColors.entries())
    .map(([color, data]) => ({ color, ...data }))
    .sort((a, b) => b.count - a.count);

  colorAnalysis.all = sortedColors;

  // Categorize colors
  const backgroundColors = sortedColors
    .filter((c) => c.category === 'background')
    .slice(0, 5)
    .map((c) => c.color);

  const textColors = sortedColors
    .filter((c) => c.category === 'text')
    .slice(0, 5)
    .map((c) => c.color);

  const accentColors = sortedColors
    .filter((c) => c.category === 'accent')
    .slice(0, 5)
    .map((c) => c.color);

  // Dominant colors are the most frequently used overall
  const dominantColors = sortedColors.slice(0, 8).map((c) => c.color);

  colorAnalysis.dominant = dominantColors;
  colorAnalysis.background = backgroundColors;
  colorAnalysis.text = textColors;
  colorAnalysis.accent = accentColors;

  return colorAnalysis;
}
