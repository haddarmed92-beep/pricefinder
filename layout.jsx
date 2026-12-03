import "./globals.css";

export const metadata = {
  title: "PriceFinder — Comparez avant d'acheter",
  description: "Trouvez et comparez les prix des produits en un seul endroit.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
