import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-4xl font-medium tracking-tight">Page not found</h1>
      <Link href="/" className="mt-6 inline-block underline underline-offset-4">
        Go to the home page
      </Link>
    </>
  );
}
