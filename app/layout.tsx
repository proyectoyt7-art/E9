import "./globals.css";

export const metadata = {
  title: "Recetas de Desayuno",
  description: "Pierde peso sin dejar de disfrutar cada desayuno",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
