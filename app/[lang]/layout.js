import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

export default function LangLayout({ children, modal }) {
  return (
    <>
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto flex min-h-screen max-w-[1600px] border-x border-border bg-card shadow-sm">
          <Sidebar />

          <section id="inbox" className="flex min-w-0 flex-1 flex-col">
            {children}
            <Footer />
          </section>
        </div>
      </main>

      {modal}
    </>
  );
}
