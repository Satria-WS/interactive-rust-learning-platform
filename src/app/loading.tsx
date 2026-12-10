import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex justify-center items-center h-screen bg-zinc-50">
      <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
    </div>
  );
}
