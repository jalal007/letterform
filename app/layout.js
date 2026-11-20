import Sidebar from "@/components/Sidebar";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title: "Letterform",
  description: "A quieter inbox for the conversations worth keeping.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <main className="min-h-screen bg-background text-foreground">
          <div className="mx-auto flex min-h-screen max-w-[1600px] border-x border-border bg-card shadow-sm">
            <Sidebar />
            <section id="inbox" className="flex min-w-0 flex-1 flex-col">
              <Header />
              {children}
              <Footer />
            </section>
          </div>
        </main>
        <div id="modal-root-content" />
      </body>
    </html>
  );
}
