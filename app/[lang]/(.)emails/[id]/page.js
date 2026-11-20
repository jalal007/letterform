import Modal from "@/components/Modal";
import EmailDetails from "@/components/EmailDetails";

const EmailModal = ({ params: { id, lang } }) => {
  return (
    <Modal>
      <EmailDetails id={id} lang={lang} />
    </Modal>
  );
};

export default EmailModal;
