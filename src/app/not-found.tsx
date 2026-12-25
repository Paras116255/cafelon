import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section
      className="dark"
      style={{ minHeight: "80svh", display: "grid", alignItems: "center", paddingTop: "var(--header)" }}
    >
      <div className="wrap" style={{ display: "grid", gap: "1.75rem" }}>
        <h1 className="display">This page has slipped away.</h1>
        <p className="lede">The address may have changed. The café and salon are still where you left them.</p>
        <div className="actions">
          <Link className="btn btn-solid" href="/">Back to home</Link>
          <Link className="btn" href="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
