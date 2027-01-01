import type { Metadata } from "next";

// www er hovedadressen; domenet uten www videresender hit
export const SITE_URL = "https://www.tjernstad-utvikling.no";
export const SITE_NAME = "Tjernstad Utvikling";

/** Metadata for en innholdsside. Uten beskrivelse velger Google utdrag selv. */
export function contentMetadata(
  title: string,
  path: string,
  description: string | null = null,
): Metadata {
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: { canonical: path },
  };
}
