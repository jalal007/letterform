import EmailCard from "./EmailCard";

export default function EmailList({ emails, lang }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="divide-y divide-border/80">
        {emails.map((email) => (
          <EmailCard key={email.id} email={email} lang={lang} />
        ))}
      </div>
    </div>
  );
}
