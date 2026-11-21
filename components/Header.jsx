import Image from "next/image";

export default function Header({ lang, dictionary }) {
  return (
    <header className="sticky top-0 z-20 flex min-h-[76px] items-center gap-3 border-b border-border bg-card px-4 sm:px-7">
      <button
        type="button"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-md hover:bg-accent text-foreground lg:hidden"
        aria-label="Open navigation"
      >
        <Image
          src="/menu.svg"
          alt="Menu"
          className="size-5"
          width={20}
          height={20}
        />
      </button>
      <label className="relative min-w-0 flex-1">
        <Image
          src="/search.svg"
          width={17}
          height={17}
          alt="search"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-[17px]"
        />
        <input
          type="text"
          placeholder={dictionary.searchYourMail}
          aria-label="Search"
          className="flex h-10 w-full rounded-md border border-transparent bg-muted/70 pl-10 pr-3 text-sm shadow-none placeholder:text-muted-foreground/80 focus-visible:border-border focus-visible:bg-card focus-visible:outline-none"
        />
      </label>
      <button
        type="button"
        className="hidden h-10 shrink-0 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-none transition-colors hover:bg-primary/90 sm:inline-flex"
      >
        <Image
          src="/pen-line-white.svg"
          alt=""
          className="size-[15px]"
          width={15}
          height={15}
        />
        <span>{dictionary.compose}</span>
      </button>
      <button
        type="button"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-none sm:hidden"
        aria-label="Compose email"
      >
        <Image
          src="/pen-line-white.svg"
          alt=""
          className="size-[17px]"
          width={17}
          height={17}
        />
      </button>
    </header>
  );
}
