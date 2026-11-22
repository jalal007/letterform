import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";

export default async function Sidebar({ lang, dictionary }) {
  const emailData = await import("../data/emails.json");
  const emails = emailData.default;
  const totalEmails = emails.length;
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[264px] shrink-0 -translate-x-full flex-col border-r border-border bg-sidebar px-5 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:self-start lg:translate-x-0 lg:overflow-y-auto">
      <div className="flex h-[76px] items-center justify-between border-b border-border">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2.5"
          aria-label="Letterform home"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Image
              src="/mail-white.svg"
              alt="Letterform Mail Logo"
              className="size-[17px]"
              width={17}
              height={17}
            />
          </span>
          <span className="font-display text-[22px] leading-none">
            letterform
          </span>
        </Link>
        <button
          type="button"
          className="inline-flex size-9 items-center justify-center rounded-md hover:bg-accent text-foreground lg:hidden"
          aria-label="Close navigation"
        >
          <Image
            src="/x.svg"
            alt="Close"
            className="size-4"
            width={16}
            height={16}
          />
        </button>
      </div>

      <LanguageSwitcher />

      <div className="pb-5 pt-5">
        <button
          type="button"
          className="inline-flex h-11 w-full items-center justify-start gap-3 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-none transition-colors hover:bg-primary/90"
        >
          <Image
            src="/pen-line-white.svg"
            alt=""
            className="size-4"
            width={16}
            height={16}
          />
          <span>{dictionary.compose}</span>
          <span className="ml-auto text-primary-foreground/70">⌘ K</span>
        </button>
      </div>

      <nav aria-label="Mail folders" className="space-y-1">
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md bg-accent px-3 text-left text-[13px] font-semibold text-accent-foreground transition-colors"
        >
          <Image
            src="/inbox.svg"
            alt=""
            className="size-[17px]"
            width={17}
            height={17}
          />
          <span>{dictionary.inbox}</span>
          <span className="ml-auto text-[11px] font-normal tabular-nums text-muted-foreground">
            {totalEmails}
          </span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Image
            src="/star.svg"
            alt=""
            className="size-[17px]"
            width={17}
            height={17}
          />
          <span>{dictionary.starred}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Image
            src="/calendar-days.svg"
            alt=""
            className="size-[17px]"
            width={17}
            height={17}
          />
          <span>{dictionary.snoozed}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Image
            src="/send.svg"
            alt=""
            className="size-[17px]"
            width={17}
            height={17}
          />
          <span>{dictionary.sent}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Image
            src="/pen-line.svg"
            alt=""
            className="size-[17px]"
            width={17}
            height={17}
          />
          <span>{dictionary.drafts}</span>
          <span className="ml-auto text-[11px] font-normal tabular-nums text-muted-foreground">
            3
          </span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Image
            src="/mail.svg"
            alt=""
            className="size-[17px]"
            width={17}
            height={17}
          />
          <span>{dictionary.allMail}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Image
            src="/circle-help.svg"
            alt=""
            className="size-[17px]"
            width={17}
            height={17}
          />
          <span>{dictionary.spam}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Image
            src="/trash-2.svg"
            alt=""
            className="size-[17px]"
            width={17}
            height={17}
          />
          <span>{dictionary.trash}</span>
        </Link>
      </nav>

      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between px-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {dictionary.yourLabels}
          </span>
          <button
            type="button"
            className="inline-flex size-7 items-center justify-center rounded-md hover:bg-accent text-muted-foreground transition-colors"
            aria-label="Label options"
          >
            <Image
              src="/ellipsis.svg"
              alt="Options"
              className="size-4"
              width={16}
              height={16}
            />
          </button>
        </div>
        <div className="space-y-1">
          <Link
            href={`/${lang}`}
            className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span className="size-2.5 rounded-[3px] bg-avatar-rose"></span>
            <span>{dictionary.personal}</span>
          </Link>
          <Link
            href={`/${lang}`}
            className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span className="size-2.5 rounded-[3px] bg-avatar-sky"></span>
            <span>{dictionary.work}</span>
          </Link>
          <Link
            href={`/${lang}`}
            className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span className="size-2.5 rounded-[3px] bg-avatar-gold"></span>
            <span>{dictionary.travel}</span>
          </Link>
          <Link
            href={`/${lang}`}
            className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span className="size-2.5 rounded-[3px] bg-avatar-mint"></span>
            <span>{dictionary.family}</span>
          </Link>
        </div>
      </div>

      <div className="mt-auto border-t border-border py-4">
        <div className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left hover:bg-muted cursor-pointer transition-colors">
          <Image
            src="/uifaces-cartoon-avatar.jpg"
            alt="Alex Morgan"
            className="size-9 shrink-0 rounded-full object-cover border border-border"
            width={36}
            height={36}
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-medium">
              Alex Morgan
            </span>
            <span className="block truncate text-[11px] text-muted-foreground">
              Personal
            </span>
          </span>
          <Image
            src="/settings-2.svg"
            alt="Settings"
            width={16}
            height={16}
            className="size-4"
          />
        </div>
      </div>
    </aside>
  );
}
