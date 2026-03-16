import type { Metadata } from "next";
import { Afacad } from "next/font/google"
import "./globals.css";

export const metadata: Metadata = {
  title: "Telefunke",
  description: "gestiona tus partidas de Telefunke de manera sencilla y sin vueltas.",
};

const afacad = Afacad({
  subsets: ["latin"]
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={afacad.className}
      >
        {children}
      </body>
    </html>
  );
}
