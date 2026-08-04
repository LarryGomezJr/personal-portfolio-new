import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <section className="not-found-main">
        <span className="not-found-brand">LG / LARRY GOMEZ JR.</span>
        <span className="not-found-code">ERROR 404 — PAGE NOT FOUND</span>
        <h1>Wrong turn.<br/>Good recovery.</h1>
        <p>The page you were looking for does not exist or may have moved. The portfolio is still right where you left it.</p>
        <Link href="/">RETURN TO PORTFOLIO →</Link>
      </section>
      <aside className="not-found-graphic" aria-hidden="true"><span>404</span><i>ROUTE / UNKNOWN</i></aside>
    </main>
  );
}
