import Link from "next/link";
import { ExternalLink } from "lucide-react";

import {
  extractRustErrorCodes,
  getRustError,
} from "@/lib/rust-errors";

export default function RustErrorExplainer({ stderr }: { stderr: string }) {
  const codes = extractRustErrorCodes(stderr);
  if (codes.length === 0) return null;

  return (
    <section
      aria-label="Compiler error help"
      className="mb-3 rounded-lg border border-amber-300 bg-amber-50 p-3"
    >
      <h3 className="text-sm font-bold text-amber-900">Compiler help</h3>
      <p className="mt-1 text-xs text-amber-800">
        Open the official explanation for each error code. You can also run the
        command locally with your Rust toolchain.
      </p>
      <ul className="mt-2 space-y-2">
        {codes.map((code) => {
          const known = getRustError(code);

          return (
            <li key={code} className="text-sm">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href={`https://doc.rust-lang.org/error_codes/${code}.html`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  rustc --explain {code}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
                {known && (
                  <span className="text-amber-900">— {known.title}</span>
                )}
              </div>
              {known && (
                <p className="mt-1 text-xs text-amber-800">{known.summary}</p>
              )}
              <Link
                href={
                  known
                    ? `/cheatsheet/common-errors#${known.category}`
                    : "/cheatsheet/common-errors"
                }
                className="mt-1 inline-block text-xs font-medium text-amber-900 underline underline-offset-2 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
              >
                {known ? `More about ${known.category} errors` : "Error guide"}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
