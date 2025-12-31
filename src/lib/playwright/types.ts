export interface ColorAnalysis {
  dominant: string[];
  background: string[];
  text: string[];
  accent: string[];
  all: { color: string; count: number; category: string }[];
}

export interface FontUsage {
  family: string;
  usage: number;
  variants: string[];
}

export interface HeadingStyle {
  element: string;
  size: string;
  weight: string;
  lineHeight: string;
  color: string;
}

export interface TypographyAnalysis {
  fonts: FontUsage[];
  headings: HeadingStyle[];
  body: {
    size: string;
    lineHeight: string;
    weight: string;
    color: string;
  };
}

export interface SpacingValue {
  property: string;
  value: string;
  count: number;
}

export interface SpacingAnalysis {
  scale: number[];
  common: SpacingValue[];
  gaps: SpacingValue[];
}

export interface ComponentSample {
  selector: string;
  styles: Record<string, string>;
  innerHTML?: string;
}

export interface ComponentAnalysis {
  type: string;
  count: number;
  samples: ComponentSample[];
}

export interface DesignAnalysis {
  url: string;
  title: string;
  timestamp: string;
  viewport: { width: number; height: number };
  screenshot: string;
  colors: ColorAnalysis;
  typography: TypographyAnalysis;
  spacing: SpacingAnalysis;
  components: ComponentAnalysis[];
}

export interface CaptureOptions {
  url: string;
  viewport?: { width: number; height: number };
  fullPage?: boolean;
  timeout?: number;
  waitForSelector?: string;
  screenshotFormat?: 'png' | 'jpeg';
}

export interface CaptureResult {
  success: boolean;
  data?: DesignAnalysis;
  error?: string;
}
