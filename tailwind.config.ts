import type { Config } from "tailwindcss";
const svgToDataUri = require("mini-svg-data-uri");
const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");
const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // ── Vanity Corp "Studio Glass" design system (redesign) ──
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["3.25rem", { lineHeight: "3.625rem", letterSpacing: "-0.075rem", fontWeight: "700" }],
        "display-lg-mobile": ["2.125rem", { lineHeight: "2.5rem", letterSpacing: "-0.0375rem", fontWeight: "700" }],
        "headline-lg": ["2.375rem", { lineHeight: "2.75rem", letterSpacing: "-0.05rem", fontWeight: "700" }],
        "headline-lg-mobile": ["1.75rem", { lineHeight: "2.125rem", letterSpacing: "-0.025rem", fontWeight: "700" }],
        "headline-md": ["1.75rem", { lineHeight: "2.125rem", letterSpacing: "-0.025rem", fontWeight: "600" }],
        "headline-sm": ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "-0.0125rem", fontWeight: "600" }],
        "title-lg": ["1.125rem", { lineHeight: "1.625rem", letterSpacing: "0rem", fontWeight: "600" }],
        "body-lg": ["1rem", { lineHeight: "1.625rem", letterSpacing: "0rem", fontWeight: "400" }],
        "body-md": ["0.9375rem", { lineHeight: "1.5rem", letterSpacing: "0rem", fontWeight: "400" }],
        "label-lg": ["0.875rem", { lineHeight: "1.25rem", letterSpacing: "0rem", fontWeight: "600" }],
        "label-md": ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.025rem", fontWeight: "600" }],
      },
      maxWidth: {
        // Page width: 1240px at 16px root, widening to 90rem on very wide screens (see html font-size in globals.css).
        page: "min(90rem, max(77.5rem, 60vw))",
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "280ms",
        "surface-exit": "180ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
      colors: {
        "brand-violet": "#7C3AED",
        "brand-glow": "#A855F7",
        "dark-primary": "#D2BBFF",
        "dark-on-primary-container": "#EDE0FF",
        "dark-surface": "#0B0910",
        "dark-surface-container-lowest": "#100D16",
        "dark-surface-container-low": "#181420",
        "dark-surface-container": "#211C2B",
        "dark-surface-container-high": "#2B2537",
        "dark-on-surface": "#F4EFFA",
        "dark-on-surface-variant": "#C9C1D6",
        "dark-outline": "#958DA1",
        "dark-outline-variant": "#4A4455",
        "dark-inverse-surface": "#FFFFFF",
        "dark-inverse-on-surface": "#0B0910",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        card: "20px",
        panel: "28px",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        scroll: {
          to: {
            transform: "translate(calc(-50% - 0.5rem))",
          },
        },
        meteor: {
          "0%": {
            transform: "rotate(215deg) translateX(0)",
            opacity: "1",
          },
          "70%": {
            opacity: "1",
          },
          "100%": {
            transform: "rotate(215deg) translateX(-500px)",
            opacity: "0",
          },
        },
        "logo-marquee": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "glass-sheen": {
          "0%, 55%": { transform: "translateX(0) skewX(-20deg)" },
          "100%": { transform: "translateX(450%) skewX(-20deg)" },
        },
      },
      animation: {
        "logo-marquee": "logo-marquee var(--marquee-duration, 40s) linear infinite",
        float: "float 5s ease-in-out infinite",
        "glass-sheen": "glass-sheen 7s ease-in-out infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "meteor-effect": "meteor 5s linear infinite",
        scroll:
          "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
    addVariablesForColors,
    function ({ matchUtilities, theme }: any) {
      matchUtilities(
        {
          "bg-dot-thick": (value: any) => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16" fill="none"><circle fill="${value}" id="pattern-circle" cx="10" cy="10" r="2.5"></circle></svg>`
            )}")`,
          }),
        },
        { values: flattenColorPalette(theme("backgroundColor")), type: "color" }
      );
    },
  ],
} satisfies Config;
// This plugin adds each Tailwind color as a global CSS variable, e.g. var(--gray-200).
function addVariablesForColors({ addBase, theme }: any) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}
export default config;
