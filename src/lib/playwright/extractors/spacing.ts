import { Page } from 'playwright';
import { SpacingAnalysis, SpacingValue } from '../types';

interface RawSpacingData {
  property: string;
  value: string;
}

function parsePixelValue(value: string): number | null {
  if (value === '0px' || value === '0') return 0;
  const match = value.match(/^([\d.]+)px$/);
  return match ? parseFloat(match[1]) : null;
}

function findSpacingScale(values: number[]): number[] {
  // Common spacing scales: 4px, 8px base systems
  const commonScales = [
    [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96], // 4px base
    [8, 16, 24, 32, 48, 64, 96, 128], // 8px base
    [5, 10, 15, 20, 25, 30, 40, 50, 60], // 5px base
  ];

  // Count how many of the extracted values match each scale
  const scaleCounts = commonScales.map((scale) => {
    let matches = 0;
    for (const val of values) {
      if (scale.some((s) => Math.abs(s - val) <= 2)) {
        matches++;
      }
    }
    return { scale, matches };
  });

  // Return the scale with most matches, or derive from actual values
  const bestMatch = scaleCounts.sort((a, b) => b.matches - a.matches)[0];

  if (bestMatch.matches > values.length * 0.3) {
    return bestMatch.scale;
  }

  // Derive scale from actual values
  const uniqueValues = [...new Set(values)]
    .filter((v) => v > 0 && v <= 128)
    .sort((a, b) => a - b);

  return uniqueValues.slice(0, 12);
}

export async function extractSpacing(page: Page): Promise<SpacingAnalysis> {
  const rawSpacing = await page.evaluate(() => {
    const spacingData: { property: string; value: string }[] = [];
    const elements = document.querySelectorAll('*');

    const spacingProperties = [
      'margin',
      'marginTop',
      'marginRight',
      'marginBottom',
      'marginLeft',
      'padding',
      'paddingTop',
      'paddingRight',
      'paddingBottom',
      'paddingLeft',
      'gap',
      'rowGap',
      'columnGap',
    ];

    elements.forEach((el) => {
      const styles = window.getComputedStyle(el);

      spacingProperties.forEach((prop) => {
        const value = styles.getPropertyValue(
          prop.replace(/([A-Z])/g, '-$1').toLowerCase()
        );

        if (value && value !== '0px' && value !== 'normal' && value !== 'auto') {
          spacingData.push({ property: prop, value });
        }
      });
    });

    return spacingData;
  });

  // Count spacing values by property
  const spacingMap = new Map<string, number>();
  const gapMap = new Map<string, number>();
  const allPixelValues: number[] = [];

  for (const data of rawSpacing) {
    const key = `${data.property}:${data.value}`;
    const pixelValue = parsePixelValue(data.value);

    if (pixelValue !== null && pixelValue > 0) {
      allPixelValues.push(pixelValue);
    }

    if (data.property.includes('gap') || data.property === 'gap') {
      gapMap.set(key, (gapMap.get(key) || 0) + 1);
    } else {
      spacingMap.set(key, (spacingMap.get(key) || 0) + 1);
    }
  }

  // Get common spacing values
  const commonSpacing: SpacingValue[] = Array.from(spacingMap.entries())
    .map(([key, count]) => {
      const [property, value] = key.split(':');
      return { property, value, count };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 20);

  // Get gap values
  const gaps: SpacingValue[] = Array.from(gapMap.entries())
    .map(([key, count]) => {
      const [property, value] = key.split(':');
      return { property, value, count };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // Find the spacing scale used
  const scale = findSpacingScale(allPixelValues);

  return {
    scale,
    common: commonSpacing,
    gaps,
  };
}
