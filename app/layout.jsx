
import "./globals.css";

export const metadata = {
  title: "PriceFinder - Comparez les prix",
  description: "Trouvez les meilleurs prix et comparez les offres.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
