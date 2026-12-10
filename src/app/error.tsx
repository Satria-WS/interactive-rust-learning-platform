"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ErrorBoundary({ error }: { error: Error }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-lg rounded-lg border bg-red-50 p-6 shadow-lg">
        <h1 className="text-lg font-semibold text-red-700">An Error Occurred</h1>
        <p className="mt-2 text-sm text-zinc-600">
          {error?.message || "An unknown error occurred during the operation."}
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
}
