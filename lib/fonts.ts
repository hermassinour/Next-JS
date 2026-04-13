import localFont from "next/font/local";

export const headingFont = localFont({
  src: "../public/fonts/Lato-Semibold.ttf",
  variable: "--font-heading",
  display: "swap",
  preload: true,
});

export const bodyFont = localFont({
  src: "../public/fonts/Lato-Regular.ttf",
  variable: "--font-body",
  display: "swap",
  preload: false,
});

export const monoFont = localFont({
  src: "../public/fonts/FiraCode-Regular.ttf",
  variable: "--font-mono",
  display: "swap",
  preload: false,
});
