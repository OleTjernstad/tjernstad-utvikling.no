import "./globals.css";

import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/utils/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tjernstad Utvikling",
  description:
    "Informasjon om hvem Tjernstad Utvikling er, og prosjekter etter og under arbeid",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no">
      <body className="body-layout">
        {children}
        <footer>
          <address>
            <span> Tjernstad Utvikling </span> <br />
            <span className="co-name">C/O Ole Tjernstad</span>
            <br />
            <br />
            Sandervegen 590
            <br /> 2116 Sander
          </address>
          <address>
            Tlf: 988 57 810 <br />
            <br /> Org. nr. 924 359 595
            <br />
            <br />
            <Link className="a" href="/slett-konto">
              Sletting av konto i Handl
            </Link>
          </address>
        </footer>
      </body>
    </html>
  );
}
