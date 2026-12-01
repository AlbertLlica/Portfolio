/** @type {import('tailwindcss').Config} */
const config = {
    darkMode: ["class"],
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
	container: {
		center: true,
		padding: "15px",
		
	},
	screens: {
		sm: "640px",
		md: "768px",
		lg: "960px",
		xl: "1200px",
	},
	fontFamily: {
		// headings, numbers and accents
		primary: ["var(--font-jetbrainsMono)", "ui-monospace", "monospace"],
		// long-form text (better readability than monospace)
		sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
	},
  	extend: {
  		colors: {
  			primary: "#1c1c22",
			surface: {
				DEFAULT: "#232329",
				hover: "#2a2a31",
			},
			accent: {
				DEFAULT: "#00ff99",
				hover: "#00e187",
			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
