import "./globals.css";

export const metadata = { 
  title: "App",
  description: "Built with AI"
};

export default function RootLayout({ children }) {
  return (
    <html className="font-sans">
      <body>{children}</body>
    </html>
  );
}
