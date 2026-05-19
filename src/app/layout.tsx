import "./globals.css"; 

export const metadata = {
  title: "The Rick and Morty Universe",
  description: "Buscador de personajes de Rick and Morty",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-gray-900 text-white">
        {children}
      </body>
    </html>
  );
}