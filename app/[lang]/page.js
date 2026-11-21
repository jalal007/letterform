import EmailList from "@/components/EmailList";
import EmailListHeading from "@/components/EmailListHeading";
import Header from "@/components/Header";

export default async function Home({ params: { lang } }) {
  const response = await fetch(`${process.env.BASE_API_URL}/api/emails`);
  const emails = await response.json();
  return (
    <>
      <Header />
      <EmailListHeading />

      <EmailList emails={emails} />
    </>
  );
}
