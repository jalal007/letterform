import EmailList from "@/components/EmailList";
import EmailListHeading from "@/components/EmailListHeading";

export default async function Home({ params: { lang } }) {
  const response = await fetch(`${process.env.BASE_API_URL}/api/emails`);
  const emails = await response.json();
  return (
    <>
      <EmailListHeading />

      <EmailList emails={emails} />
    </>
  );
}
