import { BOOK } from "@/lib/content";
import { fixHtml } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Trackers() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-4xl">Plans, Trackers &amp; Fridge Sheet</h1><Button variant="outline" onClick={() => window.print()}>Print this page</Button></div>
      <div className="book-prose mt-6" dangerouslySetInnerHTML={{ __html: fixHtml(BOOK.trackersHtml) }} />
    </div>
  );
}
