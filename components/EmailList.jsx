"use client";
import Image from "next/image";
import { useState } from "react";
import EmailCard from "./EmailCard";
const EMAILS_PER_PAGE = 9;

export default function EmailList({ emails, lang, dictionary }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalEmails = emails.length;

  const totalPages = Math.ceil(totalEmails / EMAILS_PER_PAGE);

  const startIndex = (currentPage - 1) * EMAILS_PER_PAGE;
  const endIndex = Math.min(startIndex + EMAILS_PER_PAGE, totalEmails);

  const currentEmails = emails.slice(startIndex, endIndex);

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };
  return (
    <>
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-5 sm:px-7 sm:py-6">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <h1 className="font-display text-[28px] leading-tight sm:text-[32px]">
              {dictionary.inbox}
            </h1>
            <span className="text-[12px] text-muted-foreground">
              {totalEmails} {dictionary.message}
            </span>
          </div>
          <p className="mt-1 text-[12px] text-muted-foreground">
            {dictionary.subHeader}
          </p>
        </div>
        <div className="hidden items-center gap-2 text-[12px] text-muted-foreground sm:flex">
          <span>
            {startIndex}–{endIndex} of {totalEmails.toLocaleString()}
          </span>
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-accent text-foreground transition-colors"
            aria-label="Newer messages"
          >
            <Image
              src="/chevron-left.svg"
              alt="Newer"
              className="size-4"
              width={16}
              height={16}
            />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={currentPage === totalPages || totalEmails === 0}
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-accent text-foreground transition-colors"
            aria-label="Older messages"
          >
            <Image
              src="/chevron-right.svg"
              alt="Older"
              className="size-4"
              width={16}
              height={16}
            />
          </button>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="divide-y divide-border/80">
          {currentEmails.map((email) => (
            <EmailCard key={email.id} email={email} lang={lang} />
          ))}
        </div>
      </div>
    </>
  );
}
