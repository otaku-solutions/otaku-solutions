# Typography Section Guide

Detailed specification for the Typography & Fonts section of the prompting guide page.

## Overview

This section teaches users about typography choices for their prompts, including font showcases, typography scales, and an interactive prompt builder.

---

## Subsections

1. Typography Fundamentals (intro text)
2. Modern Web Fonts showcase (tabs by category)
3. Typography Scale Reference
4. Font Weights Guide
5. Letter Spacing Guide
6. Interactive Typography Prompt Builder
7. Live Typography Preview

---

## 1. Typography Fundamentals

Intro paragraph:

```tsx
<div className="max-w-3xl mx-auto text-center mb-12">
  <h2 className="text-3xl font-bold mb-4">Typography & Fonts</h2>
  <p className="text-text-secondary">
    Typography plays a crucial role in UI design. Effective typography enhances
    readability, establishes hierarchy, and strengthens brand identity. Here's
    how to leverage modern fonts in your designs.
  </p>
</div>
```

---

## 2. Modern Web Fonts

### Font Data Structure

```tsx
interface Font {
  name: string;
  displayName: string;
  description: string;
  sample: string;
  weights: number[];
  tags?: string[];
}

const fonts = {
  sansSerif: [
    {
      name: "Inter",
      displayName: "Inter",
      description: "A versatile, highly legible sans-serif designed for screens.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700],
      tags: ["Popular"]
    },
    {
      name: "Geist",
      displayName: "Geist Sans",
      description: "Modern sans-serif by Vercel with compact spacing and softly bent arcs.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700],
      tags: ["Trending"]
    },
    {
      name: "Plus Jakarta Sans",
      displayName: "Plus Jakarta Sans",
      description: "Friendly sans-serif designed for digital interfaces.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700, 800]
    },
    {
      name: "Manrope",
      displayName: "Manrope",
      description: "Modern geometric sans-serif with clean lines and balanced proportions.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700, 800]
    },
    {
      name: "IBM Plex Sans",
      displayName: "IBM Plex Sans",
      description: "Corporate typeface with excellent legibility for enterprise apps.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700]
    }
  ],
  monospace: [
    {
      name: "Geist Mono",
      displayName: "Geist Mono",
      description: "Clean monospaced companion to Geist Sans, ideal for code.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700]
    },
    {
      name: "JetBrains Mono",
      displayName: "JetBrains Mono",
      description: "A typeface for developers with ligature support.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700, 800]
    },
    {
      name: "IBM Plex Mono",
      displayName: "IBM Plex Mono",
      description: "Monospaced variant of IBM Plex family for code.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700]
    }
  ],
  serif: [
    {
      name: "Merriweather",
      displayName: "Merriweather",
      description: "Designed for reading on screens with strong structure.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 700, 900]
    },
    {
      name: "IBM Plex Serif",
      displayName: "IBM Plex Serif",
      description: "Contemporary serif with excellent readability.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700]
    },
    {
      name: "Libre Baskerville",
      displayName: "Libre Baskerville",
      description: "Classic serif optimized for body text on web.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [400, 700]
    }
  ],
  display: [
    {
      name: "Space Grotesk",
      displayName: "Space Grotesk",
      description: "Geometric sans-serif perfect for headings and logos.",
      sample: "AaBbCcDdEeFfGgHhIiJjKkLl",
      weights: [300, 400, 500, 600, 700]
    }
  ]
};
```

### Font Card Component

```tsx
function FontCard({ font }: { font: Font }) {
  return (
    <div className="p-6 rounded-2xl bg-surface border border-border">
      <div className="flex items-center gap-2 mb-3">
        <h4 className="font-semibold text-text-primary">{font.name}</h4>
        {font.tags?.map((tag) => (
          <Badge key={tag} variant="secondary" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>

      <p className="text-sm text-text-muted mb-2">{font.displayName}</p>

      <p className="text-2xl mb-4 text-text-primary" style={{ fontFamily: font.displayName }}>
        {font.sample}
      </p>

      <p className="text-sm text-text-secondary mb-4">{font.description}</p>

      <div className="flex flex-wrap gap-2">
        {font.weights.map((weight) => (
          <span
            key={weight}
            className="px-2 py-1 rounded bg-surface-light text-xs text-text-muted"
          >
            {weight}
          </span>
        ))}
      </div>
    </div>
  );
}
```

### Tabs Implementation

```tsx
<Tabs defaultValue="sans-serif" className="w-full">
  <TabsList className="mb-6">
    <TabsTrigger value="sans-serif">Sans-Serif UI Fonts</TabsTrigger>
    <TabsTrigger value="monospace">Monospace</TabsTrigger>
    <TabsTrigger value="serif">Serif</TabsTrigger>
    <TabsTrigger value="display">Display</TabsTrigger>
  </TabsList>

  <TabsContent value="sans-serif">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {fonts.sansSerif.map((font) => (
        <FontCard key={font.name} font={font} />
      ))}
    </div>
  </TabsContent>

  {/* Repeat for other categories */}
</Tabs>
```

---

## 3. Typography Scale Reference

```tsx
const typographyScale = [
  { label: "H1 Display", size: "2.5rem - 3rem (40-48px)" },
  { label: "H2 Heading", size: "1.75rem - 2rem (28-32px)" },
  { label: "H3 Subheading", size: "1.25rem - 1.5rem (20-24px)" },
  { label: "Body Text", size: "1rem (16px)" },
  { label: "Small Text", size: "0.875rem (14px)" },
  { label: "Micro / Caption", size: "0.75rem (12px)" }
];

<div className="grid gap-4">
  {typographyScale.map((item) => (
    <div key={item.label} className="flex justify-between items-center p-4 rounded-lg bg-surface border border-border">
      <span className="font-medium text-text-primary">{item.label}</span>
      <span className="text-text-muted text-sm">{item.size}</span>
    </div>
  ))}
</div>
```

---

## 4. Font Weights Guide

```tsx
const fontWeights = [
  { weight: "Light (300)", usage: "Subtitles, secondary text" },
  { weight: "Regular (400)", usage: "Body text, paragraphs" },
  { weight: "Medium (500)", usage: "Emphasis, subheadings" },
  { weight: "Semibold (600)", usage: "Buttons, important text" },
  { weight: "Bold (700)", usage: "Headings, strong emphasis" }
];
```

---

## 5. Letter Spacing Guide

```tsx
const letterSpacing = [
  { name: "Tight (-0.025em)", usage: "For large headlines" },
  { name: "Normal (0em)", usage: "For body text" },
  { name: "Wide (0.025em)", usage: "For improved legibility" },
  { name: "Extra Wide (0.1em)", usage: "For uppercase text" }
];
```

---

## 6. Interactive Typography Prompt Builder

### State Management

```tsx
function TypographyPromptBuilder() {
  // Font family selection
  const [fontFamily, setFontFamily] = useState<"sans-serif" | "serif" | "monospace">("sans-serif");

  // Size ranges (min-max)
  const [headingSize, setHeadingSize] = useState({ min: 40, max: 60 });
  const [subheadingSize, setSubheadingSize] = useState({ min: 28, max: 36 });
  const [bodySize, setBodySize] = useState({ min: 16, max: 20 });

  // Weights
  const [headingWeight, setHeadingWeight] = useState(640);
  const [subheadingWeight, setSubheadingWeight] = useState(560);
  const [bodyWeight, setBodyWeight] = useState(460);

  // Letter spacing
  const [headingSpacing, setHeadingSpacing] = useState(-0.06);
  const [bodySpacing, setBodySpacing] = useState(0);
  const [capsSpacing, setCapsSpacing] = useState(0.05);

  const fontFamilyMap = {
    "sans-serif": "Inter",
    "serif": "Merriweather",
    "monospace": "Geist Mono"
  };

  const generatedPrompt = `Create a landing page using ${fontFamilyMap[fontFamily]} font with the following typography scale:

• Headings: ${headingSize.min}-${headingSize.max}px, font-weight: ${headingWeight}, letter-spacing: ${headingSpacing}em
• Subheadings: ${subheadingSize.min}-${subheadingSize.max}px, font-weight: ${subheadingWeight}, letter-spacing: ${bodySpacing}em
• Body text: ${bodySize.min}-${bodySize.max}px, font-weight: ${bodyWeight}, line-height: 1.5
• Button text: 16px, font-weight: ${subheadingWeight}
• Ensure proper contrast and hierarchy between text elements`;

  return (
    <div className="space-y-8">
      {/* Builder UI */}
    </div>
  );
}
```

### Font Family Selector UI

```tsx
<div className="space-y-4">
  <h4 className="font-medium text-text-primary">1. Select Typeface Family</h4>
  <div className="grid grid-cols-3 gap-4">
    {[
      { value: "sans-serif", label: "Sans-Serif", examples: "Inter, Geist, Manrope, Plus Jakarta Sans" },
      { value: "serif", label: "Serif", examples: "Merriweather, IBM Plex Serif, Libre Baskerville" },
      { value: "monospace", label: "Monospace", examples: "Geist Mono, IBM Plex Mono, JetBrains Mono" }
    ].map((option) => (
      <button
        key={option.value}
        onClick={() => setFontFamily(option.value as typeof fontFamily)}
        className={cn(
          "p-4 rounded-xl border text-left transition-all",
          fontFamily === option.value
            ? "border-primary bg-primary/10"
            : "border-border hover:border-border-light"
        )}
      >
        <span className="font-medium text-text-primary">{option.label}</span>
        <p className="text-xs text-text-muted mt-1">{option.examples}</p>
      </button>
    ))}
  </div>
</div>
```

### Slider Component Pattern

Use a range input or import a slider component:

```tsx
<div className="space-y-4">
  <h4 className="font-medium text-text-primary">2. Font Size Scale</h4>

  <div className="space-y-4">
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm text-text-secondary">Headings</span>
        <span className="text-sm text-text-muted">{headingSize.min}-{headingSize.max}px</span>
      </div>
      <input
        type="range"
        min="32"
        max="72"
        value={headingSize.max}
        onChange={(e) => setHeadingSize({ ...headingSize, max: parseInt(e.target.value) })}
        className="w-full"
      />
    </div>

    {/* Repeat for subheadings and body */}
  </div>
</div>
```

### Generated Prompt Display

```tsx
<div className="space-y-4">
  <div className="flex items-center justify-between">
    <h4 className="font-medium text-text-primary">Generated Prompt</h4>
    <CopyButton text={generatedPrompt} />
  </div>
  <div className="p-4 rounded-xl bg-surface-light border border-border font-mono text-sm whitespace-pre-wrap text-text-secondary">
    {generatedPrompt}
  </div>
</div>
```

---

## 7. Live Typography Preview

Shows real-time preview as user adjusts settings.

```tsx
function TypographyPreview({
  fontFamily,
  headingSize,
  bodySize,
  headingWeight,
  bodyWeight
}: PreviewProps) {
  const fontMap = {
    "sans-serif": "Inter, sans-serif",
    "serif": "Merriweather, serif",
    "monospace": "Geist Mono, monospace"
  };

  return (
    <div className="p-6 rounded-2xl bg-surface border border-border">
      <h4 className="text-sm text-text-muted mb-4">Live Typography Preview</h4>

      <div style={{ fontFamily: fontMap[fontFamily] }}>
        <p className="text-xs text-accent mb-2">Tag Example</p>

        <h1
          style={{
            fontSize: `${headingSize.max}px`,
            fontWeight: headingWeight
          }}
          className="text-text-primary mb-4"
        >
          Main Heading Example
        </h1>

        <h2
          style={{
            fontSize: `${Math.round((headingSize.max + bodySize.max) / 2)}px`,
            fontWeight: Math.round((headingWeight + bodyWeight) / 2)
          }}
          className="text-text-primary mb-4"
        >
          Subheading Example
        </h2>

        <p
          style={{
            fontSize: `${bodySize.max}px`,
            fontWeight: bodyWeight
          }}
          className="text-text-secondary mb-6"
        >
          This is an example of body text that would be used for the main content
          of your website or application. The font size, weight, and spacing are
          optimized for readability across different devices and screen sizes.
        </p>

        <Button>Primary Button</Button>
      </div>
    </div>
  );
}
```
