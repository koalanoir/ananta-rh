import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Congo Maritime RH",
  description: "Portail de gestion des ressources humaines de Congo Maritime Services Company, conçu par Ananta Group.",
  openGraph: { title: "Congo Maritime RH", description: "Portail de gestion des ressources humaines de Congo Maritime Services Company.", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Congo Maritime RH", description: "Portail de gestion des ressources humaines de Congo Maritime Services Company.", images: ["/og.png"] },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body>{children}</body></html>}
