import EmailList from "@/components/EmailList";
import EmailListHeading from "@/components/EmailListHeading";
import Header from "@/components/Header";
import { getDictionary } from "./dictionaries";
export default async function Home({ params }) {
  const { lang } = params;
  const dictionary = await getDictionary(lang);
  const emailData = await import("../../data/emails.json");
  const emails = emailData.default;

  return (
    <>
      <Header dictionary={dictionary} lang={lang} />
      <EmailListHeading />
      <EmailList emails={emails} lang={lang} />
    </>
  );
}
