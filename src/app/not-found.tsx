import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-tech-grid px-6 pt-24">
      <div className="max-w-lg border border-border-subtle bg-bg-primary p-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
          ERROR // 404
        </p>
        <h1 className="font-editorial mt-3 text-4xl font-semibold text-fg-primary">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-fg-muted">
          Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
          <br />
          The requested page could not be found on vinslab.my.id.
        </p>
        <Link
          href="/"
          className="badge-lime mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
