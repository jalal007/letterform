import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { getDictionary } from "./dictionaries";

export default async function LangLayout({ children, modal, params }) {
  const { lang } = params;
  const dictionary = await getDictionary(lang);
  return (
    <>
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto flex min-h-screen max-w-[1600px] border-x border-border bg-card shadow-sm">
          <Sidebar lang={lang} dictionary={dictionary} />

          <section id="inbox" className="flex min-w-0 flex-1 flex-col">
            {children}
            <Footer lang={lang} dictionary={dictionary} />
          </section>
        </div>
      </main>

      {modal}
    </>
  );
}
