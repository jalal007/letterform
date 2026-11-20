import EmailDetails from "@/components/EmailDetails";

const EmailDetailsPage = ({ params: { id, lang } }) => {
  return <EmailDetails id={id} lang={lang} />;
};

export default EmailDetailsPage;
