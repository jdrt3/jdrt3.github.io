import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-ds-lg bg-background p-ds-xl text-center text-foreground" data-oid="bd7fe6caa0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <span className="type-label text-primary" data-oid="878232183b">404 / Off the reel</span>
      <h1 className="type-heading" data-oid="478a54c602">Page not found</h1>
      <p className="type-body max-w-xl text-muted-foreground" data-oid="a768582dce">This link doesn’t lead to a project. Head back to the portfolio to explore the work.</p>
      <Link to="/" className="ds-button ds-button-primary" data-oid="bff6eb77f4">Back to the portfolio</Link>
    </main>
  )
}
