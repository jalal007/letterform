import EmailList from "@/components/EmailList";
import EmailListHeading from "@/components/EmailListHeading";
import Header from "@/components/Header";

export default async function Home({ params }) {
  const { lang } = params;
  const emailData = await import("../../data/emails.json");
  const emails = emailData.default;

  return (
    <>
      <Header />
      <EmailListHeading />
      <EmailList emails={emails} lang={lang} />
    </>
  );
}
