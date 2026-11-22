import Link from "next/link";

export default function EmailNotFound({ emailId, lang = "en" }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center">
      <p className="text-7xl font-bold tracking-tight text-primary">404</p>

      <h1 className="mt-4 text-2xl font-semibold text-foreground">
        Email Not Found
      </h1>

      <p className="mt-3 text-sm text-muted-foreground">
        This email with {emailId} id was not found!
      </p>

      <Link
        href={`/${lang}`}
        className="mt-6 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Back to Inbox
      </Link>
    </main>
  );
}
