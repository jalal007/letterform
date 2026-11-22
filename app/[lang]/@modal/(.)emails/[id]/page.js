import Modal from "@/components/Modal";
import EmailDetails from "@/components/EmailDetails";
import EmailNotFound from "@/components/EmailNotFound";

export default async function EmailModal({ params }) {
  const { id, lang } = params;

  const emailData = await import("../../../../../data/emails.json");
  const emails = emailData.default;

  const email = emails.find((item) => String(item.id) === String(id));

  return (
    <Modal>
      {!email ? (
        <EmailNotFound emailId={id} lang={lang} />
      ) : (
        <EmailDetails id={id} lang={lang} />
      )}
    </Modal>
  );
}
