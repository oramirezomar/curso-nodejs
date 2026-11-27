import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Node.js: de los fundamentos a aplicaciones completas",
  description:
    "Curso de autoestudio de Node.js: fundamentos, TypeScript, testing, Clean Architecture, bases de datos, REST, autenticación, WebHooks y WebSockets. Lecciones interactivas con imágenes, ejercicios guiados y autoevaluación.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
