/*
 * The notebook's colours for the places that can't read the CSS variables:
 * the share image, the home-screen icon and the browser's theme colour.
 * The variables in styles/base.css are the source of truth; a unit test
 * checks that these values match them (and print.css, and the fixed
 * colours of the paper objects), so a palette change can't miss a file.
 */

export const light = {
  paper: "#fbfbf8",
  ink: "#1a2238",
  graphite: "#5d6472",
  pen: "#2a4bb0",
  margin: "#c73a3a",
} as const;

export const dark = {
  paper: "#1f2725",
  ink: "#ecefe9",
  graphite: "#a9b3ad",
  margin: "#ff8a80",
} as const;
