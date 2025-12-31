import { Page } from 'playwright';
import { ComponentAnalysis, ComponentSample } from '../types';

interface ComponentPattern {
  type: string;
  selectors: string[];
  styleProps: string[];
}

const COMPONENT_PATTERNS: ComponentPattern[] = [
  {
    type: 'button',
    selectors: ['button', '[role="button"]', 'a.btn', 'a.button', '.btn', '.button'],
    styleProps: ['backgroundColor', 'color', 'borderRadius', 'padding', 'fontSize', 'fontWeight', 'border'],
  },
  {
    type: 'card',
    selectors: ['.card', '[class*="card"]', 'article', '.panel', '[class*="panel"]'],
    styleProps: ['backgroundColor', 'borderRadius', 'boxShadow', 'padding', 'border'],
  },
  {
    type: 'navigation',
    selectors: ['nav', 'header nav', '[role="navigation"]', '.navbar', '.nav'],
    styleProps: ['backgroundColor', 'padding', 'height', 'position', 'boxShadow'],
  },
  {
    type: 'input',
    selectors: ['input[type="text"]', 'input[type="email"]', 'input[type="password"]', 'textarea', '.input', '[class*="input"]'],
    styleProps: ['backgroundColor', 'border', 'borderRadius', 'padding', 'fontSize', 'color'],
  },
  {
    type: 'hero',
    selectors: ['.hero', '[class*="hero"]', 'section:first-of-type', '.banner', '[class*="banner"]'],
    styleProps: ['backgroundColor', 'padding', 'minHeight', 'backgroundImage'],
  },
  {
    type: 'footer',
    selectors: ['footer', '[role="contentinfo"]', '.footer'],
    styleProps: ['backgroundColor', 'padding', 'color'],
  },
  {
    type: 'link',
    selectors: ['a:not(.btn):not(.button)', 'a[href]'],
    styleProps: ['color', 'textDecoration', 'fontWeight'],
  },
  {
    type: 'heading',
    selectors: ['h1', 'h2', 'h3'],
    styleProps: ['fontSize', 'fontWeight', 'color', 'lineHeight', 'marginBottom'],
  },
  {
    type: 'badge',
    selectors: ['.badge', '.tag', '.chip', '.pill', '[class*="badge"]', '[class*="tag"]'],
    styleProps: ['backgroundColor', 'color', 'borderRadius', 'padding', 'fontSize'],
  },
  {
    type: 'avatar',
    selectors: ['.avatar', '[class*="avatar"]', 'img[class*="profile"]', 'img[class*="user"]'],
    styleProps: ['width', 'height', 'borderRadius', 'border'],
  },
];

function getUniqueSelector(element: Element): string {
  if (element.id) {
    return `#${element.id}`;
  }

  const classes = Array.from(element.classList).slice(0, 3).join('.');
  const tag = element.tagName.toLowerCase();

  if (classes) {
    return `${tag}.${classes}`;
  }

  return tag;
}

export async function extractComponents(page: Page): Promise<ComponentAnalysis[]> {
  const components: ComponentAnalysis[] = [];

  for (const pattern of COMPONENT_PATTERNS) {
    const componentData = await page.evaluate(
      ({ selectors, styleProps, type }) => {
        const samples: {
          selector: string;
          styles: Record<string, string>;
          innerHTML?: string;
        }[] = [];

        const seen = new Set<string>();

        for (const selector of selectors) {
          try {
            const elements = document.querySelectorAll(selector);

            elements.forEach((el) => {
              if (samples.length >= 5) return;

              // Skip hidden elements
              const rect = el.getBoundingClientRect();
              if (rect.width === 0 || rect.height === 0) return;

              const styles = window.getComputedStyle(el);
              const styleObj: Record<string, string> = {};

              styleProps.forEach((prop) => {
                const value = styles.getPropertyValue(
                  prop.replace(/([A-Z])/g, '-$1').toLowerCase()
                );
                if (value && value !== 'none' && value !== 'normal' && value !== 'auto') {
                  styleObj[prop] = value;
                }
              });

              // Create a signature to avoid duplicates
              const signature = JSON.stringify(styleObj);
              if (seen.has(signature)) return;
              seen.add(signature);

              // Get unique selector
              let uniqueSelector = el.tagName.toLowerCase();
              if (el.id) {
                uniqueSelector = `#${el.id}`;
              } else if (el.classList.length > 0) {
                const classes = Array.from(el.classList).slice(0, 3).join('.');
                uniqueSelector = `${el.tagName.toLowerCase()}.${classes}`;
              }

              // Get sample content for certain types
              let innerHTML: string | undefined;
              if (['button', 'link', 'badge'].includes(type)) {
                innerHTML = el.textContent?.trim().slice(0, 50);
              }

              samples.push({
                selector: uniqueSelector,
                styles: styleObj,
                innerHTML,
              });
            });
          } catch {
            // Invalid selector, skip
          }
        }

        return samples;
      },
      { selectors: pattern.selectors, styleProps: pattern.styleProps, type: pattern.type }
    );

    if (componentData.length > 0) {
      // Count total elements matching this pattern
      const count = await page.evaluate((selectors) => {
        let total = 0;
        for (const selector of selectors) {
          try {
            total += document.querySelectorAll(selector).length;
          } catch {
            // Invalid selector
          }
        }
        return total;
      }, pattern.selectors);

      components.push({
        type: pattern.type,
        count,
        samples: componentData,
      });
    }
  }

  return components.sort((a, b) => b.count - a.count);
}
