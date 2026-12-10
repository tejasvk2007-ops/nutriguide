import Navbar from "../components/Navbar";
import "./globals.css";

export const metadata = {
  title: "NutriParent — Healthy food choices for parents of school children",
  description: "Check packaged foods, read labels, audit your pantry and plan balanced tiffins. Community Project BCS308P1.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <footer className="footer">
          <strong>NutriParent</strong> — Community Project BCS308P1, VTU III Sem CSE, Sahyadri College of Engineering &amp; Management, Mangaluru. Guide: Mrs. Aparna Krishnan.
          <br />
          For education only — not medical advice. Food values are typical values per 100g; always check the packet label, because recipes change. Photos: Unsplash.
        </footer>
      </body>
    </html>
  );
}
