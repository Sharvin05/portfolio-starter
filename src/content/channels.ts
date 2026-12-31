import type { Channels } from "./types";

/**
 * Your YouTube, TikTok, Instagram or other channels. The section stays hidden until you add a link, e.g.
 * { label: "YouTube", href: "https://www.youtube.com/@your-handle", display: "@your-handle", icon: "youtube" },
 * To list it in the top navigation too, add { label: "Channels", href: "/#channels" } to `nav` in profile.ts.
 */
export const channels: Channels = {
  kicker: "My Channels",
  title: [{ text: "Watch What I'm" }, { text: "Making.", highlight: true }],
  lede: "Short videos about what I build and learn.",
  links: [],
};
