import "./globals.css";

export const metadata = {
  title: "Letterform",
  description: "A quieter inbox for the conversations worth keeping.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
