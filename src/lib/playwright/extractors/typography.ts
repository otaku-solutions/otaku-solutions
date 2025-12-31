import { Page } from 'playwright';
import { TypographyAnalysis, FontUsage, HeadingStyle } from '../types';

interface RawFontData {
  family: string;
  size: string;
  weight: string;
  lineHeight: string;
  color: string;
  element: string;
}

function normalizeFontFamily(family: string): string {
  // Remove quotes and get the primary font
  return family
    .split(',')[0]
    .trim()
    .replace(/['"]/g, '');
}

function parsePixelValue(value: string): number {
  const match = value.match(/^([\d.]+)px$/);
  return match ? parseFloat(match[1]) : 0;
}

export async function extractTypography(page: Page): Promise<TypographyAnalysis> {
  const rawFontData = await page.evaluate(() => {
    const fontData: {
      family: string;
      size: string;
      weight: string;
      lineHeight: string;
      color: string;
      element: string;
    }[] = [];

    const elements = document.querySelectorAll('*');

    elements.forEach((el) => {
      const styles = window.getComputedStyle(el);
      const tagName = el.tagName.toLowerCase();

      // Only process elements with text content
      if (el.childNodes.length > 0) {
        const hasTextNode = Array.from(el.childNodes).some(
          (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
        );

        if (hasTextNode || ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'a', 'li', 'td', 'th', 'label', 'button'].includes(tagName)) {
          fontData.push({
            family: styles.fontFamily,
            size: styles.fontSize,
            weight: styles.fontWeight,
            lineHeight: styles.lineHeight,
            color: styles.color,
            element: tagName,
          });
        }
      }
    });

    return fontData;
  });

  // Process font families
  const fontFamilyMap = new Map<string, { count: number; variants: Set<string> }>();

  for (const data of rawFontData) {
    const family = normalizeFontFamily(data.family);
    const variant = `${data.weight} ${data.size}`;

    const existing = fontFamilyMap.get(family);
    if (existing) {
      existing.count++;
      existing.variants.add(variant);
    } else {
      fontFamilyMap.set(family, { count: 1, variants: new Set([variant]) });
    }
  }

  const fonts: FontUsage[] = Array.from(fontFamilyMap.entries())
    .map(([family, data]) => ({
      family,
      usage: data.count,
      variants: Array.from(data.variants),
    }))
    .sort((a, b) => b.usage - a.usage)
    .slice(0, 10);

  // Extract heading styles
  const headingElements = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
  const headingMap = new Map<string, HeadingStyle>();

  for (const data of rawFontData) {
    if (headingElements.includes(data.element) && !headingMap.has(data.element)) {
      headingMap.set(data.element, {
        element: data.element,
        size: data.size,
        weight: data.weight,
        lineHeight: data.lineHeight,
        color: data.color,
      });
    }
  }

  const headings = headingElements
    .filter((el) => headingMap.has(el))
    .map((el) => headingMap.get(el)!);

  // Find most common body text style (paragraphs and spans)
  const bodyFonts = rawFontData.filter((d) =>
    ['p', 'span', 'div', 'li'].includes(d.element)
  );

  const bodySizeMap = new Map<string, number>();
  for (const data of bodyFonts) {
    const key = `${data.size}|${data.lineHeight}|${data.weight}`;
    bodySizeMap.set(key, (bodySizeMap.get(key) || 0) + 1);
  }

  let mostCommonBody = { size: '16px', lineHeight: '1.5', weight: '400', color: '#000000' };
  let maxCount = 0;

  for (const [key, count] of bodySizeMap.entries()) {
    if (count > maxCount) {
      maxCount = count;
      const [size, lineHeight, weight] = key.split('|');
      const matchingData = bodyFonts.find(
        (d) => d.size === size && d.lineHeight === lineHeight && d.weight === weight
      );
      mostCommonBody = {
        size,
        lineHeight,
        weight,
        color: matchingData?.color || '#000000',
      };
    }
  }

  return {
    fonts,
    headings,
    body: mostCommonBody,
  };
}
