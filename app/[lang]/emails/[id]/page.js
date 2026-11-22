import EmailDetails from "@/components/EmailDetails";
import EmailNotFound from "@/components/EmailNotFound";

export default async function EmailDetailsPage({ params }) {
  const { id, lang } = params;

  const emailData = await import("../../../../data/emails.json");
  const emails = emailData.default;

  const email = emails.find((item) => String(item.id) === String(id));

  if (!email) {
    return <EmailNotFound emailId={id} lang={lang} />;
  }

  return <EmailDetails id={id} lang={lang} />;
}
