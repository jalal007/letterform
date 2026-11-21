import { getDictionary } from "@/app/[lang]/dictionaries";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
export default async function EmailDetails({ id, lang }) {
  const dictionary = await getDictionary(lang);

  const emailData = await import("../data/emails.json");
  const emails = emailData.default;

  const email = emails.find((item) => String(item.id) === String(id));

  if (!email) {
    notFound();
  }

  const avatarUrl = `/${email.avatar.split("/").map(encodeURIComponent).join("/")}`;

  return (
    <section className="flex min-w-0 flex-1 flex-col">
      <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4 sm:px-7">
        <div className="flex items-center gap-2">
          <Link
            href={`/${lang}`}
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-foreground transition-colors"
            aria-label="Back to inbox"
          >
            <Image
              src="/arrow-left.svg"
              alt="Back"
              className="size-4"
              width={16}
              height={16}
            />
          </Link>
          <Link
            href={`/${lang}`}
            className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Inbox
          </Link>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-foreground transition-colors"
            aria-label="Archive message"
          >
            <Image
              src="/archive.svg"
              alt="Archive"
              className="size-4"
              width={16}
              height={16}
            />
          </button>
          <button
            type="button"
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-avatar-gold-foreground transition-colors"
            aria-label="Starred"
          >
            <Image
              src={email.starred ? "/star-gold.svg" : "/star.svg"}
              alt="Starred"
              className="size-4"
              width={16}
              height={16}
            />
          </button>
          <button
            type="button"
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-foreground transition-colors"
            aria-label="More message actions"
          >
            <Image
              src="/ellipsis.svg"
              alt="More actions"
              className="size-[17px]"
              width={17}
              height={17}
            />
          </button>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-12 sm:py-8 lg:px-16">
        <div className="mx-auto max-w-[800px]">
          <h1 className="font-display text-[26px] font-normal leading-snug text-foreground sm:text-[32px]">
            {email.subject}
          </h1>

          <div className="mt-6 flex items-start gap-3">
            <Image
              src={avatarUrl}
              alt={email.name}
              className="size-10 shrink-0 rounded-full object-cover"
              width={40}
              height={40}
            />
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <p className="text-[13px] font-semibold text-foreground">
                  {email.name}
                </p>
                <time className="text-[11px] text-muted-foreground">
                  {email.date} at {email.time}
                </time>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-1 text-[11px] text-muted-foreground">
                <span>{email.email}</span>
                <span>{email.recipient}</span>
                <Image
                  src="/chevron-down.svg"
                  alt=""
                  className="size-[13px]"
                  width={13}
                  height={13}
                />
              </div>
            </div>
          </div>

          <div className="ml-[52px] mt-6 space-y-4 text-[14px] leading-[1.8] text-foreground/90 sm:mt-7">
            {email.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {email.attachment && (
              <figure className="mt-6 overflow-hidden rounded-md border border-border">
                <Image
                  src={`/${email.attachment.file}`}
                  alt={email.attachment.name}
                  loading="lazy"
                  width={992}
                  height={672}
                  className="aspect-[3/2] w-full object-cover"
                />
                <figcaption className="flex items-center gap-2 bg-muted/60 px-3 py-2 text-[11px] text-muted-foreground">
                  <Image
                    src="/paperclip.svg"
                    alt=""
                    className="size-[13px]"
                    width={13}
                    height={13}
                  />
                  <span>
                    {email.attachment.name} · {email.attachment.type}
                  </span>
                </figcaption>
              </figure>
            )}
          </div>

          <div className="ml-[52px] mt-8 flex items-center gap-3 border-t border-border pt-6">
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-medium text-foreground shadow-none transition-colors hover:bg-muted"
            >
              <Image
                src="/arrow-left-right.svg"
                alt=""
                className="size-[15px]"
                width={16}
                height={16}
              />
              <span>Reply</span>
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-medium text-foreground shadow-none transition-colors hover:bg-muted"
            >
              <Image
                src="/arrow-right-left.svg"
                alt=""
                className="size-[15px]"
                width={16}
                height={16}
              />
              <span>Forward</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
