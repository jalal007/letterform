import Image from "next/image";
import Link from "next/link";
export default function EmailCard({ email, lang }) {
  const avatarUrl = `/${email.avatar
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;

  return (
    <>
      <Link
        href={`/${lang}/emails/${email.id}`}
        className="group flex min-h-[80px] cursor-pointer items-center gap-3 bg-primary/[0.025] px-4 py-3 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 sm:gap-4 sm:px-7"
      >
        {email.starred === true ? (
          <span
            className="flex size-5 shrink-0 items-center justify-center rounded-sm text-avatar-gold-foreground transition-colors"
            aria-label="Starred"
          >
            <Image
              src="/star-gold.svg"
              alt="Starred"
              className="size-[15px]"
              width={15}
              height={15}
            />
          </span>
        ) : (
          <span className="flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground/50 opacity-0 transition-colors group-hover:opacity-100 hover:text-avatar-gold-foreground">
            <Image
              src="/star.svg"
              alt="Star"
              className="size-[15px]"
              width={15}
              height={15}
            />
          </span>
        )}
        <Image
          src={avatarUrl}
          alt={email.name}
          className="size-9 shrink-0 rounded-full object-cover"
          width={36}
          height={36}
        />
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center justify-between gap-3">
            <span className="truncate text-[13px] font-semibold text-foreground">
              {email.name}
            </span>
            <span className="shrink-0 text-[11px] font-semibold tabular-nums text-foreground">
              {email.date}
            </span>
          </div>
          <div className="mt-1 flex min-w-0 items-baseline gap-1.5">
            <span className="truncate text-[13px] font-semibold text-foreground">
              {email.subject}
            </span>
            <span className="hidden min-w-0 truncate text-[12px] text-muted-foreground sm:inline">
              -{email.preview}
            </span>
          </div>
          <p className="mt-1 truncate text-[12px] text-muted-foreground sm:hidden">
            {email.preview}
          </p>
        </div>
        {email.unread && (
          <span
            className="ml-0.5 size-2 shrink-0 rounded-full bg-primary"
            aria-label="Unread"
          ></span>
        )}
      </Link>
    </>
  );
}
