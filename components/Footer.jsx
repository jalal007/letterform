export default function Footer({lang, dictionary}) {
  return (
    <footer className="flex items-center justify-between border-t border-border px-4 py-3.5 text-[11px] text-muted-foreground sm:px-7">
      <span>{dictionary.storage} · 2.4 GB of 15 GB used</span>
      <span className="hidden sm:inline">Last synced just now</span>
    </footer>
  );
}
