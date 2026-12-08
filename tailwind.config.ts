import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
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
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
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
        // Cambodia Birding Tours custom colors
        nature: {
          forest: "hsl(var(--forest-green))",
          "footer": "hsl(var(--footer-green))",
          "forest-light": "hsl(var(--forest-green-light))",
          sage: "hsl(var(--nature-sage))",
          "sage-light": "hsl(var(--sage-light))",
          "sage-pale": "hsl(var(--nature-sage-pale))",
          "sage-pale-hover": "hsl(var(--nature-sage-pale-hover))",
          "sage-mist": "hsl(var(--nature-sage-mist))",
          "sage-mist-hover": "hsl(var(--nature-sage-mist-hover))",
          "sage-soft": "hsl(var(--nature-sage-soft))",
          sand: "hsl(var(--sand-beige))",
          "sand-dark": "hsl(var(--sand-beige-dark))",
          brown: "hsl(var(--warm-brown))",
          "brown-light": "hsl(var(--warm-brown-light))",
          gold: "hsl(var(--nature-gold))",
          "gold-light": "hsl(var(--nature-gold-light))",
          saffron: "hsl(var(--nature-saffron))",
          "saffron-light": "hsl(var(--nature-saffron-light))",
          terracotta: "hsl(var(--nature-terracotta))",
          "terracotta-light": "hsl(var(--nature-terracotta-light))",
          sky: "hsl(var(--sky-blue))",
          "sky-light": "hsl(var(--sky-blue-light))",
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float": "float 3s ease-in-out infinite",
        "fade-in": "fade-in 0.6s ease-out",
        "slide-up": "slide-up 0.6s ease-out",
      },
      keyframes: {
        ...{
          "accordion-down": {
            from: { height: "0" },
            to: { height: "var(--radix-accordion-content-height)" },
          },
          "accordion-up": {
            from: { height: "var(--radix-accordion-content-height)" },
            to: { height: "0" },
          },
          "float": {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(-10px)" },
          },
          "fade-in": {
            from: { opacity: "0" },
            to: { opacity: "1" },
          },
          "slide-up": {
            from: { opacity: "0", transform: "translateY(30px)" },
            to: { opacity: "1", transform: "translateY(0px)" },
          },
        },
      },
      backgroundImage: {
        "gradient-hero": "var(--gradient-hero)",
        "gradient-nature": "var(--gradient-nature)",
        "gradient-conservation": "var(--gradient-conservation)",
        "gradient-gold": "var(--gradient-gold)",
      },
      boxShadow: {
        "nature": "var(--shadow-nature)",
        "card": "var(--shadow-card)",
        "float": "var(--shadow-float)",
      },
      fontFamily: {
        serif: ["Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
