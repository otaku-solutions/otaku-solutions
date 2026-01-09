import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "scripts/**",
  ]),
  {
    rules: {
      // Disable React compiler warnings (these patterns are intentional and work correctly)
      // - setState in useEffect for hydration/mounting is standard React pattern
      // - Math.random in useMemo with empty deps generates consistent values per mount
      // - Ref access during render is sometimes necessary for certain patterns
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/refs": "off",
      "react-hooks/purity": "off",
      // Allow unused vars with underscore prefix
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      // Allow img element for SVGs and integration logos that don't need Next.js Image optimization
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
