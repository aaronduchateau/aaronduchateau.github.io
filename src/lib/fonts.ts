import localFont from "next/font/local";

/**
 * Theme fonts are vendored under `src/fonts/`.
 * The production build must not download them from Google Fonts.
 */

/** Display/heading font (replaced Syne — its metrics clipped g/y/p descenders). */
export const fontDisplay = localFont({
  src: "../fonts/outfit-latin.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "500 700",
});

export const fontSans = localFont({
  src: "../fonts/dm-sans-latin.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "400 700",
});

/** Relic Guy — adventure serif display. */
export const fontAdventure = localFont({
  src: "../fonts/libre-baskerville-latin.woff2",
  variable: "--font-adventure",
  display: "swap",
  weight: "400 700",
});

/**
 * Cursive Roman Empire — elegant script for h1/h2 display moments.
 * Caveat remains available as --font-hand for softer handwritten accents.
 */
export const fontCursive = localFont({
  src: "../fonts/great-vibes-latin.woff2",
  variable: "--font-cursive",
  display: "swap",
  weight: "400",
});

/** Optional handwritten accent (not the primary Roman display face). */
export const fontHand = localFont({
  src: "../fonts/caveat-latin.woff2",
  variable: "--font-hand",
  display: "swap",
  weight: "500 700",
});

export const fontRoman = localFont({
  src: "../fonts/cinzel-latin.woff2",
  variable: "--font-roman",
  display: "swap",
  weight: "400 700",
});

/** Psychedelic Hippie — groovy display script. */
export const fontHippie = localFont({
  src: "../fonts/pacifico-latin.woff2",
  variable: "--font-hippie",
  display: "swap",
  weight: "400",
});

/** Conspiracy Theorist — typewriter / classified-document display. */
export const fontConspiracy = localFont({
  src: "../fonts/special-elite-latin.woff2",
  variable: "--font-conspiracy",
  display: "swap",
  weight: "400",
});

/** Galaxy Guy — wide HUD / starship display. */
export const fontGalaxy = localFont({
  src: "../fonts/orbitron-latin.woff2",
  variable: "--font-galaxy",
  display: "swap",
  weight: "500 700",
});

/** Atlantic Guy — classical sea-king display. */
export const fontAtlantean = localFont({
  src: "../fonts/cormorant-garamond-latin.woff2",
  variable: "--font-atlantean",
  display: "swap",
  weight: "500 700",
});

/** Captain Guy — stark condensed title-card / helm HUD display. */
export const fontCaptainGuy = localFont({
  src: "../fonts/oswald-latin.woff2",
  variable: "--font-captain-guy",
  display: "swap",
  weight: "500 700",
});

/** Nerd — CRT terminal / phosphor readout display. */
export const fontNerd = localFont({
  src: "../fonts/vt323-latin.woff2",
  variable: "--font-nerd",
  display: "swap",
  weight: "400",
});

/** Pop Art Guy — blocky screen-print display. */
export const fontPopArt = localFont({
  src: "../fonts/archivo-black-latin.woff2",
  variable: "--font-pop-art",
  display: "swap",
  weight: "400",
});

/** Pop Art Guy — brush-marker signature accent. */
export const fontPopArtScript = localFont({
  src: "../fonts/permanent-marker-latin.woff2",
  variable: "--font-pop-art-script",
  display: "swap",
  weight: "400",
});

/** Dream Guy — distressed hand-inked parlor display. */
export const fontSurrealist = localFont({
  src: [
    {
      path: "../fonts/im-fell-english-latin-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/im-fell-english-latin-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-surrealist",
  display: "swap",
});

/** Dog Days Guy — soft rounded display type. */
export const fontDogDaysGuy = localFont({
  src: "../fonts/fredoka-latin.woff2",
  variable: "--font-dog-days-guy",
  display: "swap",
  weight: "500 700",
});

/** Retro Guy — chunky arcade display type. */
export const fontRetroGuy = localFont({
  src: "../fonts/luckiest-guy-latin.woff2",
  variable: "--font-retro-guy",
  display: "swap",
  weight: "400",
});

/** Driver Guy — brush script title (Drive poster / Mr Dafoe). */
export const fontDriverGuy = localFont({
  src: "../fonts/mr-dafoe-latin.woff2",
  variable: "--font-driver-guy",
  display: "swap",
  weight: "400",
});

/** Driver Guy — condensed night-drive HUD / UI. */
export const fontDriverGuySans = localFont({
  src: [
    {
      path: "../fonts/rajdhani-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/rajdhani-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/rajdhani-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-driver-guy-sans",
  display: "swap",
});
