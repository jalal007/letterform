"use client";

import { usePathname } from "next/navigation";

const LanguageSwitcher = () => {
  const pathname = usePathname();

  const currentLocale = pathname.split("/")[1];
  const isBangla = currentLocale === "bn";

  const handleLanguageChange = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const newLocale = isBangla ? "en" : "bn";

    const newPath = pathname.replace(/^\/(en|bn)(?=\/|$)/, `/${newLocale}`);

    window.location.href = newPath;
  };

  return (
    <label className="inline-flex cursor-pointer items-center gap-2 pt-5">
      <span className="text-xs font-semibold text-muted-foreground">ENG</span>

      <span className="relative inline-block h-7 w-12">
        <input
          type="checkbox"
          checked={isBangla}
          onChange={handleLanguageChange}
          className="peer sr-only"
          aria-label="Toggle language between English and Bangla"
        />

        <span className="absolute inset-0 rounded-full bg-gray-300 transition-colors duration-300 peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2" />

        <span className="absolute left-1 top-1 size-5 rounded-full bg-white shadow-sm transition-transform duration-300 peer-checked:translate-x-5" />
      </span>

      <span className="text-xs font-semibold text-muted-foreground">BAN</span>
    </label>
  );
};

export default LanguageSwitcher;
