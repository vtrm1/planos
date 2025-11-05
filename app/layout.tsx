import "./globals.css";

export const metadata = {
  title: "Planos Personalizados",
  description:
    "Soluções inteligentes de planejamento e consultoria para impulsionar o crescimento do seu negócio.",
  openGraph: {
    title: "Planos Personalizados",
    description:
      "Soluções inteligentes de planejamento e consultoria para impulsionar o crescimento do seu negócio.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
