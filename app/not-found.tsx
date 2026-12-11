import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap prose" style={{ paddingBlock: "6rem" }}>
      <h1>Page not found</h1>
      <p>This page does not exist or has moved. <Link href="/en">Go to the home page</Link>.</p>
    </main>
  );
}
