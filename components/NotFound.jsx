import Link from "next/link";

export default function NotFound({ lang = "en" }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center">
      <p className="text-7xl font-bold tracking-tight text-primary">404</p>

      <h1 className="mt-4 text-2xl font-semibold text-foreground">
        Page Not Found
      </h1>

      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Sorry, the page you are looking for does not exist or may have been
        moved.
      </p>

      <Link
        href={`/${lang}`}
        className="mt-6 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Back to Home
      </Link>
    </main>
  );
}
