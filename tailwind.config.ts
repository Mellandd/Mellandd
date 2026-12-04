import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

// A Hallmark token as a Tailwind colour that still takes opacity modifiers (bg-primary/10).
const tok = (name: string) =>
  `color-mix(in oklch, var(--color-${name}) calc(<alpha-value> * 100%), transparent)`;

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  // base.css owns .container (capped at --container, gutters from --gutter).
  corePlugins: { container: false },
  theme: {
    extend: {
      // Every colour resolves to a Hallmark token in src/tokens.css.
      colors: {
        border: tok("rule"),
        input: tok("rule"),
        ring: tok("focus"),
        background: tok("paper"),
        foreground: tok("ink"),
        primary: { DEFAULT: tok("accent"), foreground: tok("accent-ink") },
        secondary: { DEFAULT: tok("paper-3"), foreground: tok("ink-2") },
        destructive: { DEFAULT: tok("error"), foreground: tok("ink") },
        muted: { DEFAULT: tok("paper-2"), foreground: tok("muted") },
        accent: { DEFAULT: tok("paper-3"), foreground: tok("ink") },
        popover: { DEFAULT: tok("paper-2"), foreground: tok("ink") },
        card: { DEFAULT: tok("paper-2"), foreground: tok("ink") },
        sidebar: {
          DEFAULT: tok("paper"),
          foreground: tok("ink"),
          primary: tok("accent"),
          "primary-foreground": tok("accent-ink"),
          accent: tok("paper-3"),
          "accent-foreground": tok("ink"),
          border: tok("rule"),
          ring: tok("focus"),
        },
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        mono: ["var(--font-outlier)"],
        pixel: ["var(--font-display)"],
      },
      borderRadius: {
        lg: "var(--radius-card)",
        md: "calc(var(--radius-card) - 2px)",
        sm: "calc(var(--radius-card) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { transform: "translateY(-4px)", opacity: "0" },
          to: { transform: "none", opacity: "1" },
        },
        "accordion-up": {
          from: { opacity: "1" },
          to: { opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
        "accordion-up": "accordion-up 0.15s cubic-bezier(0.7, 0, 0.84, 0)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
