import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#121018", cream: "#fffaf0", lime: "#d7ff51", coral: "#ff7355", lavender: "#d9c8ff" }, boxShadow: { punch: "5px 5px 0 #121018" } } }, plugins: [] };
export default config;
