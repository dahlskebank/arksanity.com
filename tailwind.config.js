/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{njk,md,html,js}"],
  theme: {
    extend: {
      colors: {
        ark: {
          dark: "#080e1a",
          panel: "#0b1d2e",
          "panel-light": "#102a40",
          border: "#1a4a6b",
          cyan: "#00d4ff",
          "cyan-dim": "#0a8ab0",
          "cyan-glow": "#00e5ff",
          teal: "#0e7490",
          green: "#7fff00",
          "green-glow": "#a0ff40",
          amber: "#f0a030",
          red: "#ff4040",
        },
      },
      fontFamily: {
        ark: ['"Rajdhani"', "sans-serif"],
        mono: ['"Share Tech Mono"', "monospace"],
      },
      backgroundImage: {
        "noise-broken": "url('/assets/bg-broken_noise.png')",
        "noise-diagonal": "url('/assets/bg-light_noise_diagonal.png')",
        "prism": "url('/assets/bg-prism.png')",
      },
      boxShadow: {
        "ark-glow": "0 0 15px rgba(0, 212, 255, 0.3), inset 0 0 15px rgba(0, 212, 255, 0.05)",
        "ark-glow-strong": "0 0 25px rgba(0, 212, 255, 0.5), inset 0 0 25px rgba(0, 212, 255, 0.1)",
        "ark-green": "0 0 20px rgba(127, 255, 0, 0.4)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scan": "scan 8s linear infinite",
        "flicker": "flicker 3s ease-in-out infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        glowPulse: {
          "0%, 100%": { textShadow: "0 0 10px rgba(127, 255, 0, 0.6), 0 0 20px rgba(127, 255, 0, 0.3)" },
          "50%": { textShadow: "0 0 20px rgba(127, 255, 0, 0.8), 0 0 40px rgba(127, 255, 0, 0.5), 0 0 60px rgba(127, 255, 0, 0.2)" },
        },
      },
    },
  },
  plugins: [],
};
