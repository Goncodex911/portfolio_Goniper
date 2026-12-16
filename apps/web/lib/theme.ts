// Runs in <head> before paint: the saved choice wins, else the system setting.
// The "theme" key and "dark" class must match components/theme-toggle.tsx.
export const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)}catch(e){}`;
